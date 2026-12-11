import type { Quantity } from "@/lib/quantity";
import { routeLoadUomIdentity, type RouteLoadUom } from "./routeLoadUom";
import type { Shop, Zone } from "@/types/dispatch";

const prefix = "wanasah:dispatch:d10:";
const safeScope = (scope: string | null) => Boolean(scope && /^\d+:\d+:\d+$/.test(scope));
const validId = (v: unknown): v is string => typeof v === "string" && /^[1-9]\d*$/.test(v) && Number.isSafeInteger(Number(v));
const positiveQty = (v: unknown): v is Quantity => typeof v === "string" &&
  /^\d+(?:\.\d+)?$/.test(v) && Number.isFinite(Number(v)) && Number(v) >= 0;
const write = (key: string, payload: object) => {
  try { localStorage.setItem(key, JSON.stringify(payload)); } catch { /* Keep editing in memory if storage is full. */ }
};
const read = (key: string): unknown => {
  try { const data = localStorage.getItem(key); return data ? JSON.parse(data) as unknown : null; }
  catch { return null; }
};
export const routeDraftKey = (scope: string, warehouse: string, vehicle: string, zone: string, driver: string) =>
  `${prefix}route:${scope}:${warehouse}:${vehicle}:${zone}:${driver}`;
export const shortageDraftKey = (scope: string) => `${prefix}shortage:${scope}`;

type RouteDraft = { scope: string; warehouse: string; vehicle: string; zone: string; driver: string;
  base: Record<string, Quantity>; targets: Record<string, Quantity>;
  unit_signatures: Record<string, string>; version: 2 };

export function saveRouteLoadDraft(scope: string | null, warehouse: string, vehicle: string, zone: string, driver: string,
  base: Record<string, Quantity>, targets: Record<string, Quantity>,
  units: Record<string, RouteLoadUom>): void {
  if (!safeScope(scope) || ![warehouse, vehicle, zone, driver].every(validId)) return;
  if (Object.keys(targets).length > 160 || Object.keys(base).length > 160) return;
  const entries = Object.entries(targets);
  if (!entries.every(([key, value]) => validId(key) && positiveQty(value))) return;
  if (!Object.entries(base).every(([key, value]) => validId(key) && positiveQty(value))) return;
  const ids = [...new Set([...Object.keys(base), ...Object.keys(targets)])];
  // Never save a target without its authenticated UOM fingerprint. A V1
  // storage row without such evidence must not cross a conversion change.
  if (ids.some(id => !units[id])) return;
  const unit_signatures = Object.fromEntries(ids.map(id => [id, routeLoadUomIdentity(units[id])]));
  write(routeDraftKey(scope!, warehouse, vehicle, zone, driver), {
    scope, warehouse, vehicle, zone, driver, version: 2, base, targets, unit_signatures,
  } satisfies RouteDraft);
}
function matchingRouteLoadDraft(scope: string | null, warehouse: string, vehicle: string, zone: string, driver: string,
  current: Record<string, Quantity>): RouteDraft | null {
  if (!safeScope(scope) || ![warehouse, vehicle, zone, driver].every(validId)) return null;
  const value = read(routeDraftKey(scope!, warehouse, vehicle, zone, driver));
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const draft = value as Partial<RouteDraft>;
  if (draft.version !== 2 || draft.scope !== scope || draft.warehouse !== warehouse ||
      draft.vehicle !== vehicle || draft.zone !== zone || draft.driver !== driver ||
      !draft.base || !draft.targets || !draft.unit_signatures ||
      Array.isArray(draft.unit_signatures)) return null;
  const source = Object.entries(draft.base), targets = Object.entries(draft.targets);
  if (targets.length > 160 || source.length > 160 || !source.every(([k,v]) => validId(k) && positiveQty(v)) ||
      !targets.every(([k,v]) => validId(k) && positiveQty(v))) return null;
  // The complete positive-only vehicle read proves zero for absent SKUs.
  if (source.some(([id, qty]) => (current[id] ?? "0") !== qty) ||
      targets.some(([id]) => (current[id] ?? "0") !== (draft.base![id] ?? "0"))) return null;
  const ids = new Set([...source.map(([id]) => id), ...targets.map(([id]) => id)]);
  if (Object.keys(draft.unit_signatures).length !== ids.size ||
      [...ids].some(id => typeof draft.unit_signatures![id] !== "string")) return null;
  return draft as RouteDraft;
}

export function routeLoadDraftMissingUnits(scope: string | null, warehouse: string, vehicle: string, zone: string, driver: string,
  current: Record<string, Quantity>, authorizedUnits: Record<string, RouteLoadUom>): string[] {
  const draft = matchingRouteLoadDraft(scope, warehouse, vehicle, zone, driver, current);
  return draft ? Object.keys(draft.unit_signatures).filter(id => !authorizedUnits[id]) : [];
}

export function restoreRouteLoadDraft(scope: string | null, warehouse: string, vehicle: string, zone: string, driver: string,
  current: Record<string, Quantity>, authorizedUnits: Record<string, RouteLoadUom>): Record<string, Quantity> | null {
  const draft = matchingRouteLoadDraft(scope, warehouse, vehicle, zone, driver, current);
  if (!draft || Object.entries(draft.unit_signatures).some(([id, signature]) =>
    !authorizedUnits[id] || signature !== routeLoadUomIdentity(authorizedUnits[id]))) return null;
  return { ...current, ...draft.targets };
}
export function clearRouteLoadDraft(scope: string | null, warehouse: string, vehicle: string, zone: string, driver: string): void {
  if (safeScope(scope) && [warehouse, vehicle, zone, driver].every(validId))
    localStorage.removeItem(routeDraftKey(scope!, warehouse, vehicle, zone, driver));
}

export type ShortageDraftRow = {
  productId: string; productName: string; quantity: number;
  /** Missing on legacy/historical rows; never infer canonical UOM from a name. */
  baseUomCode?: string | null;
};
export type DispatchShortageDraft = {
  scope: string; zoneId: string; shopId: string; driverId: string;
  rows: ShortageDraftRow[]; version: 2;
};
const validatedBaseCode = (value: unknown): string | null =>
  typeof value === "string" && value.length > 0 && value.length <= 64 &&
  !/[\s<>&]/u.test(value) ? value : null;
export function clearShortageDraft(scope: string | null): void {
  if (safeScope(scope)) localStorage.removeItem(shortageDraftKey(scope!));
}
export function saveShortageDraft(scope: string | null, draft: Omit<DispatchShortageDraft, "scope" | "version">): void {
  if (!safeScope(scope) || !validId(draft.zoneId) || !validId(draft.shopId) ||
      (draft.driverId !== "" && !validId(draft.driverId)) || !draft.rows.length ||
      draft.rows.length > 80 || !draft.rows.every(row => validId(row.productId) &&
        row.productName.length > 0 && row.productName.length <= 300 &&
        Number.isSafeInteger(row.quantity) && row.quantity > 0)) return;
  write(shortageDraftKey(scope!), {
    ...draft, scope, version: 2,
    rows: draft.rows.map(row => ({
      productId: row.productId, productName: row.productName, quantity: row.quantity,
      baseUomCode: validatedBaseCode(row.baseUomCode),
    })),
  } satisfies DispatchShortageDraft);
}
export function restoreShortageDraft(scope: string | null,
  zones: readonly Zone[], shops: readonly Shop[], drivers: readonly { id: string }[],
): DispatchShortageDraft | null {
  if (!safeScope(scope)) return null;
  const value = read(shortageDraftKey(scope!));
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const draft = value as DispatchShortageDraft | (Omit<DispatchShortageDraft, "version"> & {version: 1});
  if ((draft.version !== 1 && draft.version !== 2) ||
      draft.scope !== scope || !validId(draft.zoneId) ||
      !validId(draft.shopId) || !zones.some(zone => zone.id === draft.zoneId) ||
      !shops.some(shop => shop.id === draft.shopId && shop.zoneId === draft.zoneId && !shop.archived) ||
      (draft.driverId !== "" && !drivers.some(driver => driver.id === draft.driverId)) ||
      !Array.isArray(draft.rows) || draft.rows.length === 0 || draft.rows.length > 80 ||
      !draft.rows.every(row => row && validId(row.productId) && typeof row.productName === "string" &&
        row.productName.length > 0 && row.productName.length <= 300 &&
        Number.isSafeInteger(row.quantity) && row.quantity > 0)) return null;
  return {
    ...draft, version: 2,
    // Legacy V1 had no unit signature: preserve quantities and pins exactly,
    // but an old row can never claim a verified UOM or available stock.
    rows: draft.rows.map(row => ({
      productId: row.productId, productName: row.productName, quantity: row.quantity,
      baseUomCode: draft.version === 2 ? validatedBaseCode(row.baseUomCode) : null,
    })),
  };
}
