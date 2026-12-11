import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { apiErrorCode, apiErrorMessage, apiErrorStatus } from "@/lib/apiErrors";
import { isDashboardSessionCurrent, type DashboardSession } from "@/lib/authStorage";
import {
  completeDurableOperation, getOrCreateDurableCommand, hashPayload,
  readDurableCommand, type DurableCommand,
} from "@/lib/durableOperations";
import {
  isOriginalRouteUuid, isRouteLaunchIntent, originalRouteReceipt,
  routeLaunchActorMatchesSession,
  readRouteLaunchPendingOwner, routeLaunchIntent, routeLaunchPendingKey,
  routeLaunchReadback, routeLaunchRejection, routeLaunchScopeKey, routeLaunchText,
  type RouteLaunchActor, type RouteLaunchIntent, type RouteLaunchOutcome,
} from "./contract";

export function routeLaunchOutcomeMessage(language: string, outcome: RouteLaunchOutcome) {
  const fallback = routeLaunchText(language, outcome.kind);
  const code = "error" in outcome ? apiErrorCode(outcome.error) : undefined;
  // A transport conflict still needs readback. Only client-owned text may be
  // shown while the operation remains unresolved.
  return code ? apiErrorMessage({ status: 409, code }, fallback) : fallback;
}

type AuthFetch = (path: string, opts?: RequestInit) => Promise<unknown>;
type Stored = DurableCommand<RouteLaunchIntent>;
type Inputs = {
  actor: RouteLaunchActor;
  authorized: () => boolean;
  canPost?: () => boolean;
  current: () => boolean;
  fetch: AuthFetch;
};
const unknown = (requestId?: string): RouteLaunchOutcome => ({ kind: "unknown", requestId });
const denied = (error: unknown): boolean => [401, 403].includes(apiErrorStatus(error) ?? 0);
const sameId = (a: RouteLaunchIntent, b: RouteLaunchIntent) =>
  hashPayload(a).then(first => hashPayload(b).then(second => first === second));

/** One independently testable D07 command boundary; React is merely its adapter.
 * A persisted UUID + business payload survives lost 201, navigation, reload and
 * same-actor login. Authorization is ALWAYS rechecked by genuine Backend GET.
 */
export function createRouteLaunchRecovery({ actor, authorized, canPost = authorized, current, fetch }: Inputs) {
  const scope = routeLaunchScopeKey(actor);
  const pendingKey = routeLaunchPendingKey(actor.actorScope);
  // An uncertain original in Warehouse A blocks a new UUID in Warehouse B.
  const actorLock = `wanasah:dispatch:route-launch:actor:${actor.actorScope}`;
  let disposed = false;
  let writing = false;
  let revoked = false;
  let verifiedId: string | null = null;
  let epoch = 0;
  const controllers = new Set<AbortController>();
  const live = (captured: number): boolean => !disposed && epoch === captured && current();
  const isAllowed = (token: number) => live(token) && !revoked && authorized();
  const cancelled = (token: number): RouteLaunchOutcome =>
    live(token) ? { kind: "blocked" } : { kind: "stale" };
  const checkAccess = (token: number): RouteLaunchOutcome | null =>
    !live(token) ? { kind: "stale" } : !isAllowed(token) ? { kind: "blocked" } : null;

  const call = async (path: string, opts: RequestInit, token: number): Promise<unknown> => {
    if (!isAllowed(token)) throw Object.assign(new Error("D07_ACCESS_NOT_CURRENT"), { status: 403 });
    const controller = new AbortController();
    controllers.add(controller);
    try {
      const response = await fetch(path, { ...opts, signal: controller.signal });
      if (!isAllowed(token)) throw Object.assign(new Error("D07_ACCESS_NOT_CURRENT"), { status: 403 });
      return response;
    } finally {
      controllers.delete(controller);
    }
  };

  const ensureOwner = (command: Stored | null): boolean => {
    const pointer = readRouteLaunchPendingOwner(actor.actorScope);
    if (pointer && (pointer.warehouseId !== actor.warehouseId ||
        pointer.vehicleId !== actor.vehicleId ||
        (command && pointer.requestId !== command.requestId))) return false;
    if (command && !pointer) {
      // Persist before any POST or fail closed, preserving the original body.
      localStorage.setItem(pendingKey, JSON.stringify({
        warehouseId: actor.warehouseId, vehicleId: actor.vehicleId,
        requestId: command.requestId,
      }));
    }
    return true;
  };
  const requireOriginal = async (): Promise<Stored | null> => {
    const command = await readDurableCommand<RouteLaunchIntent>(scope);
    if (command && (!isOriginalRouteUuid(command.requestId) ||
      !isRouteLaunchIntent(command.payload, actor))) throw new Error("D07_CORRUPT_OR_FOREIGN_COMMAND");
    return command;
  };

  const readback = async (command: Stored, token: number, cancel = false): Promise<RouteLaunchOutcome> => {
    try {
      const path = `/dispatch/route/create-operations/${command.requestId}`;
      const options: RequestInit = cancel
        ? { method: "POST", body: JSON.stringify({ ...command.payload, request_id: command.requestId }) }
        : { method: "GET", cache: "no-store" };
      const raw = await call(cancel ? `${path}/cancel` : path, options, token);
      if (!isAllowed(token)) return cancelled(token);
      const receipt = routeLaunchReadback(raw, command.requestId);
      if (receipt) {
        verifiedId = command.requestId;
        return { kind: "committed", requestId: command.requestId, receipt, intent: command.payload };
      }
      const rejection = routeLaunchRejection(raw, command.requestId, actor);
      if (rejection && ensureOwner(command)) {
        // The actor's lock is still held. Remove only the server-fenced command.
        completeDurableOperation(scope, command.requestId);
        localStorage.removeItem(pendingKey);
        return { kind: "rejected", requestId: command.requestId, rejection, intent: command.payload };
      }
      return unknown(command.requestId);
    } catch (error) {
      if (!live(token)) return { kind: "stale" };
      if (denied(error)) { revoked = true; return { kind: "blocked" }; }
      return cancel ? readback(command, token) : unknown(command.requestId);
    }
  };

  const postOriginal = async (command: Stored, token: number): Promise<RouteLaunchOutcome> => {
    if (!canPost()) return unknown(command.requestId);
    try {
      const body = JSON.stringify({ ...command.payload, request_id: command.requestId });
      const raw = await call("/dispatch/route", { method: "POST", body }, token);
      if (!live(token)) return { kind: "stale" };
      const receipt = originalRouteReceipt(raw, command.requestId);
      if (receipt) {
        verifiedId = command.requestId;
        return { kind: "committed", requestId: command.requestId, receipt, intent: command.payload };
      }
      return readback(command, token);
    } catch (error) {
      if (!live(token)) return { kind: "stale" };
      if (denied(error)) { revoked = true; return { kind: "blocked" }; }
      // This POST may already have COMMITTED. GET the ORIGINAL UUID only;
      // never fetch active_routes as counterfeit proof or create a new UUID.
      const recovered = await readback(command, token);
      const status = apiErrorStatus(error);
      if (recovered.kind === "unknown" && status === 409) {
        return { kind: "conflict", requestId: command.requestId, error };
      }
      if (recovered.kind === "unknown" && status && status >= 400 && status < 500 && status !== 408) {
        return { ...recovered, error };
      }
      return recovered;
    }
  };

  const perform = async (
    kind: "launch" | "recover" | "retry" | "cancel", supplied?: RouteLaunchIntent,
  ): Promise<RouteLaunchOutcome> => {
    const token = epoch;
    const failed = checkAccess(token);
    if (failed) return failed;
    // Cross-tab lock is mandatory: refusing an operation is safer than two
    // tabs inventing different UUIDs for the same route intent.
    if (writing || typeof navigator === "undefined" || !navigator.locks?.request) {
      return { kind: "busy" };
    }
    writing = true;
    try {
      return await navigator.locks.request(
        actorLock,
        { mode: "exclusive", ifAvailable: true },
        async (lock): Promise<RouteLaunchOutcome> => {
          if (!lock) return { kind: "busy" } satisfies RouteLaunchOutcome;
          if (checkAccess(token)) return cancelled(token);
          let existing: Stored | null;
          try {
            existing = await requireOriginal();
            if (!ensureOwner(existing)) return { kind: "conflict" };
          } catch {
            return { kind: "blocked" }; // corrupted records never get overwritten
          }
          if (checkAccess(token)) return cancelled(token);
          if (kind === "launch") {
            if (!supplied || !canPost()) return { kind: "blocked" };
            let normalized: RouteLaunchIntent;
            try {
              normalized = routeLaunchIntent(supplied);
              if (normalized.source_location_id !== actor.warehouseId ||
                  normalized.vehicle_id !== actor.vehicleId) return { kind: "blocked" };
            } catch {
              return { kind: "blocked" };
            }
            if (existing) {
              if (!(await sameId(existing.payload, normalized))) {
                return { kind: "conflict", requestId: existing.requestId };
              }
              if (checkAccess(token)) return cancelled(token);
              // A second click / refresh NEVER posts while prior outcome is uncertain.
              return readback(existing, token);
            }
            try {
              existing = await getOrCreateDurableCommand(scope, normalized);
              if (!isOriginalRouteUuid(existing.requestId) ||
                  !isRouteLaunchIntent(existing.payload, actor) || !ensureOwner(existing)) {
                return { kind: "blocked" };
              }
            } catch {
              return { kind: "blocked" }; // no POST without safe durable persistence
            }
            if (checkAccess(token)) return cancelled(token);
            return postOriginal(existing, token);
          }
          if (!existing) return { kind: "idle" };
          if (kind === "cancel") return readback(existing, token, true);
          const result = await readback(existing, token);
          if (result.kind !== "unknown" || kind === "recover") return result;
          if (checkAccess(token)) return cancelled(token);
          // Explicit user Retry, only after GET UNKNOWN. Exact original UUID
          // and immutable persisted payload are sent; server remains authority.
          return postOriginal(existing, token);
        },
      );
    } catch {
      return live(token) ? { kind: "blocked" } : { kind: "stale" };
    } finally {
      writing = false;
    }
  };

  return {
    launch: (intent: RouteLaunchIntent) => perform("launch", intent),
    recover: () => perform("recover"),
    cancelOriginal: () => perform("cancel"),
    retryOriginal: () => perform("retry"),
    readPending: () => isAllowed(epoch) ? requireOriginal() : Promise.resolve(null),
    acknowledge: (requestId: string): boolean => {
      if (!current() || disposed || revoked || !authorized() ||
          verifiedId !== requestId || !isOriginalRouteUuid(requestId)) return false;
      try {
        completeDurableOperation(scope, requestId);
        const pointer = readRouteLaunchPendingOwner(actor.actorScope);
        if (pointer && pointer.requestId === requestId &&
            pointer.warehouseId === actor.warehouseId &&
            pointer.vehicleId === actor.vehicleId) localStorage.removeItem(pendingKey);
        verifiedId = null;
        return true;
      } catch { return false; }
    },
    dispose: () => {
      disposed = true;
      epoch++;
      for (const controller of controllers) controller.abort();
      controllers.clear();
    },
  };
}

export type UseRouteLaunchRecoveryOptions = {
  actor: RouteLaunchActor | null;
  session: DashboardSession;
  authorized: boolean;
  canPost?: boolean;
  language: string;
  fetch: AuthFetch;
  onCommitted?: (receipt: Extract<RouteLaunchOutcome, { kind: "committed" }>["receipt"]) => void;
};

/** Mountable by DispatchBoard AFTER D10 merge. No Board or D10 module imports.
 * Same actor may restore the durable UUID on a fresh login, but stale
 * responses from old principals/permissions are never admitted.
 */
export function useRouteLaunchRecovery({
  actor, session, authorized, canPost = authorized, language, fetch, onCommitted,
}: UseRouteLaunchRecoveryOptions) {
  const [result, setResult] = useState<RouteLaunchOutcome>({ kind: "idle" });
  const [busy, setBusy] = useState(false);
  const [restoring, setRestoring] = useState(true);
  const latest = useRef({ authorized, canPost, onCommitted, fetch });
  latest.current = { authorized, canPost, onCommitted, fetch };
  const key = actor && routeLaunchActorMatchesSession(actor, session.identity)
    ? (() => { try { return routeLaunchScopeKey(actor); } catch { return null; } })() : null;
  const controller = useMemo(() => {
    if (!actor || !key) return null;
    return createRouteLaunchRecovery({
      actor,
      current: () => isDashboardSessionCurrent(session),
      authorized: () => latest.current.authorized,
      canPost: () => latest.current.canPost,
      fetch: (path, options) => latest.current.fetch(path, options),
    });
    // Deliberately reset only on verified actor/scope/login generation.
  }, [key, session.generation, session.identity, authorized]);
  useEffect(() => {
    setResult({ kind: authorized && key ? "idle" : "blocked" });
    setBusy(false);
    setRestoring(Boolean(controller && authorized && key));
    if (!controller || !authorized || !key) {
      setRestoring(false);
      return () => { controller?.dispose(); };
    }
    let active = true;
    void controller.recover().then(answer => {
      if (!active || !isDashboardSessionCurrent(session) || !latest.current.authorized) return;
      setResult(answer);
      if (answer.kind === "committed") latest.current.onCommitted?.(answer.receipt);
    }).finally(() => {
      if (active && isDashboardSessionCurrent(session)) setRestoring(false);
    });
    return () => { active = false; controller.dispose(); };
  }, [controller, authorized, session, key]);

  const run = useCallback(async (operation: "launch" | "recover" | "retry" | "cancel", intent?: RouteLaunchIntent) => {
    if (!controller || !latest.current.authorized) return { kind: "blocked" } as RouteLaunchOutcome;
    if (busy || restoring) return { kind: "busy" } as RouteLaunchOutcome;
    setBusy(true);
    try {
      const answer = operation === "launch" && intent ? await controller.launch(intent)
        : operation === "retry" ? await controller.retryOriginal()
          : operation === "cancel" ? await controller.cancelOriginal() : await controller.recover();
      if (answer.kind !== "stale" && isDashboardSessionCurrent(session) && latest.current.authorized) {
        setResult(answer);
        if (answer.kind === "committed") latest.current.onCommitted?.(answer.receipt);
      }
      return answer;
    } finally {
      if (isDashboardSessionCurrent(session)) setBusy(false);
    }
  }, [controller, busy, restoring, session]);

  return {
    launch: (intent: RouteLaunchIntent) => run("launch", intent),
    recover: () => run("recover"),
    cancelOriginal: () => run("cancel"),
    retryOriginal: () => run("retry"),
    acknowledge: (id: string) => {
      if (result.kind !== "committed" || result.requestId !== id) return false;
      const done = controller?.acknowledge(id) ?? false;
      if (done) setResult({ kind: "idle" });
      return done;
    },
    result: authorized && key ? result : ({ kind: "blocked" } as RouteLaunchOutcome),
    message: routeLaunchOutcomeMessage(language, authorized && key ? result : { kind: "blocked" }),
    busy: busy || restoring,
    restoring,
    hasUnresolved: result.kind === "unknown" || result.kind === "conflict" || result.kind === "committed",
  };
}
