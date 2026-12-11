import { useInventoryAccess } from "@/hooks/useInventoryAccess";
import { useTranslation } from "react-i18next";
import { resolveI18nLocale } from "@/lib/locale";
import { useDispatchOwnerNavigation } from "@/features/dispatch/useOwnerNavigation";
import { buildRouteStatusOnlyPayload } from "@/features/dispatch/routeStatusPayload";
import type { DispatchNavigationIntent } from "@/features/dispatch/navigation";
import { useState, useRef, useEffect, useLayoutEffect, useMemo, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Truck, LayoutGrid, ClipboardList, Calendar, Search, Pencil, Trash2, Plus, RotateCcw, X, Eye, Eraser, Save, XCircle, Loader2, AlertCircle, Rocket } from "lucide-react";
import { toast } from "sonner";
import { Modal } from "@/components/ui/modal";
// Components
import { CustomSelect } from "@/components/ui/custom-select";
import { ShopTable } from "@/components/dispatch/ShopTable";
import { ShopOrderScopeNotice } from "@/features/dispatch/shopOrder/ShopOrderScopeNotice";
import { shopOrderText } from "@/features/dispatch/shopOrder/messages";
import { dispatchUiText } from "@/features/dispatch/dispatchUiText";
import { useShopOrderDraft } from "@/features/dispatch/shopOrder/useShopOrderDraft";
import { compareShopSequence } from "@/features/dispatch/shopOrder/scope";
import { useShopOrderCommit } from "@/features/dispatch/shopOrder/useShopOrderCommit";
import {
  canCloseShopForm, canOpenShopForm, emptyShopForm, existingShopForm, preserveUnsavedShopOrder,
  type ShopFormState,
} from "@/features/dispatch/shopForm/contract";
import { useShopFormCommit } from "@/features/dispatch/shopForm/useShopFormCommit";
import { useShortageGroupCommit } from "@/features/dispatch/shortageGroup/useShortageGroupCommit";
import { useShortageCommandCommit } from "@/features/dispatch/shortageCommand/useShortageCommandCommit";
import { useUrgentPromotion } from "@/features/dispatch/shortageUrgent/useUrgentPromotion";
import { eligibleUrgentDrivers } from "@/features/dispatch/shortageUrgent/contract";
import { groupText } from "@/features/dispatch/shortageGroup/contract";
import { routeLaunchOutcomeMessage, useRouteLaunchRecovery } from "@/features/dispatch/routeLaunch/useRouteLaunchRecovery";
import { useCommercialPreflight } from "@/features/dispatch/commercialPreflight/useCommercialPreflight";
import { CommercialPreflightPanel } from "@/features/dispatch/commercialPreflight/CommercialPreflightPanel";
import { PREFLIGHT_AREAS, preflightCopy, preflightReason } from "@/features/dispatch/commercialPreflight/contract";
import {
  readRouteLaunchPendingOwner, routeLaunchIntent, routeLaunchText,
} from "@/features/dispatch/routeLaunch/contract";
import { shopFormText } from "@/features/dispatch/shopForm/messages";
import { PendingRoutesTable } from "@/components/dispatch/PendingRoutesTable";
import { ShortageModal } from "@/components/dispatch/ShortageModal";
import { ScheduleModal } from "@/components/dispatch/ScheduleModal";
import { RouteManagementModal } from "@/components/dispatch/RouteManagementModal";
import { RouteLifecyclePanel } from "@/features/dispatch/routeLifecycle/RouteLifecyclePanel";
import { parseRouteAssignmentProof, type LifecycleAction } from "@/features/dispatch/routeLifecycle/contract";
import { ShopFormModal } from "@/components/dispatch/ShopFormModal";
import { RecycleBinModal } from "@/components/dispatch/RecycleBinModal";
import { BulkTransferModal } from "@/components/dispatch/BulkTransferModal";
import { ZoneModal } from "@/components/dispatch/ZoneModal";
import { PostponedRoutesModal } from "@/components/dispatch/PostponedRoutesModal";
import { LaunchResourceSelect } from "@/features/dispatch/launchResources/LaunchResourceSelect";
import { selectionBlocked, useLaunchResourceAvailability, type LaunchOption } from "@/features/dispatch/launchResources/launchResourceRead";
import { VehicleCustodyRecoveryEntry } from "@/features/dispatch/custodyRecovery/VehicleCustodyRecoveryEntry";
import { ZoneRecycleBinModal } from "@/components/dispatch/ZoneRecycleBinModal";
import { ShopBulkImportModal } from "@/components/dispatch/ShopBulkImportModal";
import { AdjustInventoryModal } from "@/components/dispatch/AdjustInventoryModal";
import { TransfersRadarModal } from "@/components/dispatch/TransfersRadarModal";
import { parseDispatchNavigationState } from "@/features/dispatch/navigation";
import { createDispatchReadFence } from "@/features/dispatch/dispatchAccess";
import { DispatchAccessNotice } from "@/features/dispatch/DispatchAccessNotice";
import { DispatchChromeHost, useDispatchChromeBridge } from "@/features/dispatch/stableUi/DispatchChrome";
import { loadDispatchRead } from "@/features/dispatch/loadDispatchRead";
import { useDispatchAccessGate, type DispatchGateStatus } from "@/features/dispatch/useDispatchAccessGate";
import { useSourceWarehouseAuditStatus } from "@/features/dispatch/useSourceWarehouseAuditStatus";
import {
  clearLegacyDispatchPreferences, createDispatchAsyncEpoch,
  dispatchActorScope, readDispatchPreferences, reconcileDispatchPreferences,
  writeDispatchPreferences,
} from "@/features/dispatch/sessionScope";
import {
  clearRouteLoadDraft, clearShortageDraft, restoreRouteLoadDraft,
  restoreShortageDraft, saveRouteLoadDraft, routeLoadDraftMissingUnits, saveShortageDraft,
  type ShortageDraftRow,
} from "@/features/dispatch/dispatchDrafts";
import { RouteLoadProductTable } from "@/components/dispatch/RouteLoadProductTable";
// Types
import { TabId, Zone, PendingRoute, Shortage, Shop } from "@/types/dispatch";
import { useAuthFetch } from "@/hooks/useAuthFetch";
import { useDashboardSession } from "@/hooks/useDashboardSession";
import { captureDashboardSession, isDashboardSessionCurrent, subscribeDashboardSession } from "@/lib/authStorage";
import { apiErrorMessage, isAmbiguousRequestError } from "@/lib/apiErrors";
import { zoneText, frequencyFromDays, daysFromFrequency } from "@/features/dispatch/zones/zoneUi";
import { ZoneShopHeaderActions, ZoneShopImportAction } from "@/features/dispatch/zones/ZoneShopWorkspaceActions";
import { ZoneListItem } from "@/features/dispatch/zones/ZoneListItem";
import { ZoneBulkSelectionBar } from "@/features/dispatch/zones/ZoneBulkSelectionBar";
import { zoneShopSelection } from "@/features/dispatch/zones/zoneShopSelection";
import { verifiedZoneSave, verifiedSchedule, scheduleCommand, zoneSaveFailureKind, type ZoneSaveEvidence } from "@/features/dispatch/zones/zoneCommands";
import { type Quantity } from "@/lib/quantity";
import {
  buildRouteLoadBaseTargets, formatRouteLoadQuantity, INVALID_ROUTE_LOAD_TARGET, parseRouteLoadVehicleInventory,
  parseRouteLoadUomWindow, routeLoadUomIdentity, type RouteLoadUom,
} from "@/features/dispatch/routeLoadUom";

interface WarehouseOption {
  id: string;
  label: string;
}

interface DispatchInitPayload {
  shopScope?: "company" | "authorized_routes";
  zones?: Zone[];
  drivers?: { id: string; name: string }[];
  vehicles?: { id: string; label: string; can_execute: boolean }[];
  warehouses?: { id: string; label: string; can_execute: boolean }[];
}

interface VehicleInventoryPayload {
  product_id: string;
  product_name?: string;
}

const routeResourceRejectionCopy: Record<string, string> = {
  DISPATCH_ROUTE_REPRESENTATIVE_UNAVAILABLE: "representativeUnavailable",
  DISPATCH_ROUTE_VEHICLE_NOT_OPERATIONAL: "vehicleNotOperational",
  DISPATCH_ROUTE_ZONE_UNAVAILABLE: "zoneUnavailable",
  DISPATCH_ROUTE_ACTIVE_SESSION: "activeSession",
  DISPATCH_ROUTE_UNSETTLED_SESSION: "unsettledSession",
};

interface ArchivedZonePayload {
  id: string;
  name: string;
}

interface WorkerRealtimeEvent {
  event?: string;
  message?: string;
}

type ShopWire = Omit<Shop, "initialDebt" | "maxDebtLimit"> & {
  initialDebt: number | string | null;
  maxDebtLimit: number | string | null;
  financeRedacted?: boolean;
};

const getErrorMessage = (error: unknown): string =>
  error instanceof Error ? error.message : "حدث خطأ غير متوقع";

const normalizeShops = (data: unknown): Shop[] => {
  if (!Array.isArray(data)) return [];
  return data.map((raw) => {
    const shop = raw as ShopWire;
    const validMoney = (value: number | string | null): number | null => {
      if (value === null || (typeof value !== "number" && typeof value !== "string") ||
          (typeof value === "string" && value.trim() === "")) return null;
      const number = Number(value);
      return Number.isFinite(number) ? number : null;
    };
    const authorised = shop.financeRedacted === false;
    return {
      ...shop,
      financeRedacted: !authorised,
      initialDebt: authorised ? validMoney(shop.initialDebt) : null,
      maxDebtLimit: authorised ? validMoney(shop.maxDebtLimit) : null,
    };
  });
};

// Utils
const sortZones = (zones: Zone[]) => {
  const colorByStatus: Record<string, string> = {
    overdue: "text-red-600 font-bold",
    today: "text-emerald-600 font-bold",
    upcoming: "text-amber-500 font-bold",
    null: "text-slate-400",
  };
  const weights: Record<string, number> = {
    overdue: 4,
    today: 3,
    upcoming: 2,
    null: 0,
  };

  return [...zones]
    .map((zone) => ({
      ...zone,
      dateColor:
        colorByStatus[String(zone.scheduleStatus ?? "null")] ||
        "text-slate-500",
    }))
    .sort((a, b) => {
      const aStatus = String(a.scheduleStatus ?? "null");
      const bStatus = String(b.scheduleStatus ?? "null");
      const weightDiff = (weights[bStatus] || 0) - (weights[aStatus] || 0);
      if (weightDiff !== 0) return weightDiff;
      return String(a.startDate || "").localeCompare(String(b.startDate || ""));
    });
};

export default function DispatchBoard() {
  const session = useDashboardSession();
  const parentChrome = useDispatchChromeBridge();
  if (!session) return null;
  const page = <DispatchSession key={JSON.stringify(session)} />;
  return parentChrome ? page : <DispatchChromeHost key={JSON.stringify(session)} active>{page}</DispatchChromeHost>;
}

function DispatchSession() {
  const chromeBridge = useDispatchChromeBridge();
  const { t, i18n } = useTranslation();
  const session = useDashboardSession();
  const routeLocation = useLocation();
  const routeNavigate = useNavigate();
  const initialDispatchFocusRef = useRef(
    parseDispatchNavigationState(routeLocation.state),
  );
  const [dispatchFocus, setDispatchFocus] = useState(
    initialDispatchFocusRef.current,
  );
  const [activeTab, setActiveTab] = useState<TabId>("routes");
  const launchTabVisit = useRef({ tab: activeTab, revision: 0 });
  if (launchTabVisit.current.tab !== activeTab) {
    launchTabVisit.current = { tab: activeTab, revision: launchTabVisit.current.revision + 1 };
  }
  const [confirmDialog, setConfirmDialog] = useState<{ isOpen: boolean, title: string, message: string, onConfirm: () => void }>({ isOpen: false, title: "", message: "", onConfirm: () => { } });
  const [unsavedTabPrompt, setUnsavedTabPrompt] = useState<TabId | null>(null);

  // +++ حالات نافذة تعديل الحمولة +++
  const [isInventoryModalOpen, setIsInventoryModalOpen] = useState(false);
  const [inventoryRoute, setInventoryRoute] = useState<PendingRoute | null>(null);

  // +++ حالات رادار الحوالات +++
  const [isRadarModalOpen, setIsRadarModalOpen] = useState(false);
  const [radarRoute, setRadarRoute] = useState<PendingRoute | null>(null);
  const [radarFocusTransferId, setRadarFocusTransferId] = useState<number | null>(null);
  const [radarOpenCancel, setRadarOpenCancel] = useState(false);

  useEffect(() => {
    if (!initialDispatchFocusRef.current) return;
    routeNavigate(`${routeLocation.pathname}${routeLocation.search}`, {
      replace: true,
      state: null,
    });
  }, [routeLocation.pathname, routeLocation.search, routeNavigate]);


  const authenticatedFetch = useAuthFetch();
  const inventoryAccess = useInventoryAccess();
  const { state: checkedAccessState, grants, retry: retryAccess } = useDispatchAccessGate(inventoryAccess);
  const onDispatchRoute = routeLocation.pathname === "/dispatch";
  const [navigationVerified, setNavigationVerified] = useState(onDispatchRoute);
  const [reentryPending, setReentryPending] = useState(false);
  // A ref blocks stale passive effects in the very first return commit:
  // React may run the old effect before the state-set pending render paints.
  const reentryPendingRef = useRef(false);
  const [reentryReadPending, setReentryReadPending] = useState(false);
  const wasOnDispatchRouteRef = useRef(onDispatchRoute);
  const returningToDispatch = onDispatchRoute && !wasOnDispatchRouteRef.current;
  // Match Inventory's admission rule: a first verified same-actor read may
  // remain visible during an ordinary background refresh. A new login, role
  // revocation or failed capability read still invalidates that disclosure.
  const accessState: DispatchGateStatus = navigationVerified
    ? checkedAccessState : "loading";
  const isCompanyOwner = accessState === "ready" && inventoryAccess.isCompanyOwner;
  const discoveryAccess = accessState === "ready" ? inventoryAccess.data : undefined;
  // D03/D06: company-only financial permission, never dispatch or settlement read.
  // Server still enforces shop.financial.read + authorized Shop visibility.
  const canReadShopFinances = Boolean(isCompanyOwner ||
    discoveryAccess?.permissions.includes("shop.financial.read"));
  const canReadZoneArchive = grants.zones && Boolean(discoveryAccess?.permissions.includes("dispatch.read"));
  const productScope = discoveryAccess ? `${discoveryAccess.company_id}:${discoveryAccess.principal_id}` : null;
  // Preserve the exact same authenticated session's signed presentation on
  // navigation reentry, while commands await refreshed capability evidence.
  // useInventoryAccess is itself generation/identity-keyed and hides 401/403.
  const presentationProductScope = inventoryAccess.data &&
    accessState !== "denied" && accessState !== "error"
    ? `${inventoryAccess.data.company_id}:${inventoryAccess.data.principal_id}` : null;
  const actorScope = accessState === "ready" ? dispatchActorScope(session, discoveryAccess) : null;
  const hydratedScopeRef = useRef<string | null>(null);
  const asyncEpochRef = useRef(createDispatchAsyncEpoch(session!));
  const [dispatchReadState, setDispatchReadState] = useState<DispatchGateStatus>("loading");
  // Independent current-Bearer response admission. None of these bits grants
  // a permission: /inventory/access/me and the backend still control access.
  const [readParts, setReadParts] = useState({
    init: false, shops: false, routes: false, shortages: false,
  });
  const launchReadRef = useRef<{ isCurrent: () => boolean } | null>(null);
  const [launchShopsReady, setLaunchShopsReady] = useState(false);
  const shortageDraftHydratedRef = useRef<string | null>(null);
  const dispatchFenceRef = useRef(createDispatchReadFence());
  const dispatchDeniedRef = useRef(false);

  const tabAllowed = (tab: TabId) =>
    tab === "routes" ? grants.routes : tab === "zones" ? grants.zones : grants.launch;
  useEffect(() => {
    if (accessState !== "ready" || tabAllowed(activeTab) || (!grants.routes && grants.shortages)) return;
    setActiveTab(grants.routes ? "routes" : grants.zones ? "zones" : grants.launch ? "launch" : "routes");
  }, [accessState, activeTab, grants]);

  const [shopScope, setShopScope] = useState<"company" | "authorized_routes">("authorized_routes");
  const [zones, setZones] = useState<Zone[]>([]);
  const [drivers, setDrivers] = useState<{ id: string; name: string }[]>([]);
  const [vehicles, setVehicles] = useState<{ id: string; label: string; can_execute: boolean }[]>([]);
  const [warehouses, setWarehouses] = useState<Array<WarehouseOption & { can_execute: boolean }>>([]);
  const [selectedSourceWarehouseId, setSelectedSourceWarehouseId] = useState("");
  const [pendingRoutes, setPendingRoutes] = useState<PendingRoute[]>([]);
  const [archiveRouteFocus, setArchiveRouteFocus] = useState<string | null>(null);
  const [archiveShortageFocus, setArchiveShortageFocus] = useState<string | null>(null);
  const [shortages, setShortages] = useState<Shortage[]>([]);
  const [shops, setShops] = useState<Shop[]>([]);

  // Never hydrate from global localStorage before the backend verifies this actor.
  const [selectedZoneIdForZones, setSelectedZoneIdForZones] = useState("");
  const [selectedZoneId, setSelectedZoneId] = useState("");
  const [selectedDriverId, setSelectedDriverId] = useState("");
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  // A disabled vehicle can NEVER enter selectedVehicleId. Keep its real
  // backend option separately for a signed owner recovery dialogue.
  const [custodyRecoveryVehicle, setCustodyRecoveryVehicle] = useState<{
    actor: string; vehicle: LaunchOption;
  } | null>(null);
  const [custodyAvailabilityRevision, setCustodyAvailabilityRevision] = useState(0);
  const [routeLoadCurrent, setRouteLoadCurrent] = useState<Record<string, Quantity>>({});
  const [routeLoadTargets, setRouteLoadTargets] = useState<Record<string, Quantity>>({});
  const [routeLoadUnits, setRouteLoadUnits] = useState<Record<string, RouteLoadUom>>({});
  const [routeLoadNames, setRouteLoadNames] = useState<Record<string, string>>({});
  const [launchActionsHost, setLaunchActionsHost] = useState<HTMLDivElement | null>(null);

  const [isRouteModalOpen, setIsRouteModalOpen] = useState(false);
  const [routeModalType, setRouteModalType] = useState<"follow_up" | "transfer">("follow_up");
  const [isLifecycleModalOpen, setIsLifecycleModalOpen] = useState(false);
  const [lifecycleRoute, setLifecycleRoute] = useState<PendingRoute | null>(null);
  const [lifecycleAction, setLifecycleAction] = useState<LifecycleAction>("POSTPONE");
  const [lifecycleDriverId, setLifecycleDriverId] = useState("");
  const [lifecycleVehicleId, setLifecycleVehicleId] = useState("");
  const sourceAccess = useInventoryAccess(selectedSourceWarehouseId ? Number(selectedSourceWarehouseId) : null);
  const routeAvailabilityKey = useMemo(() => JSON.stringify(pendingRoutes.map(route =>
    JSON.stringify([route.id, route.status, route.zoneId, route.driverId, route.vehicleId,
      route.sessionEnded, route.assignmentContextRevision, route.currentPeriodId,
      route.currentDriverId, route.currentVehicleId, route.currentPeriodState,
      route.currentWorkSessionId])).sort()), [pendingRoutes]);
  const prepareLaunch = activeTab === "launch" ||
    (activeTab !== "routes" || readParts.routes) &&
    Boolean(selectedZoneId && selectedDriverId && selectedVehicleId && selectedSourceWarehouseId);
  const launchAvailability = useLaunchResourceAvailability({
    fetch: authenticatedFetch,
    actorScope,
    admitted: Boolean(onDispatchRoute && !returningToDispatch && prepareLaunch &&
      accessState === "ready" && dispatchReadState === "ready" &&
      readParts.init && grants.launch && !reentryPending &&
      !inventoryAccess.isFetching && !sourceAccess.isFetching),
    driverId: selectedDriverId, vehicleId: selectedVehicleId,
    routeEvidence: routeAvailabilityKey,
    refreshKey: custodyAvailabilityRevision,
  });
  const launchResourcesReady = launchAvailability.fresh && !selectionBlocked(
    launchAvailability.data, {
      zoneId: selectedZoneId, driverId: selectedDriverId,
      vehicleId: selectedVehicleId, warehouseId: selectedSourceWarehouseId,
    });
  // Preserve this session's React workspace between Dashboard pages. Immediately
  // fence the hidden route (including portals and asynchronous commands) BEFORE
  // paint. On return, check genuine signed /inventory/access/me; no old company,
  // Warehouse or finance rows can appear before this read and fresh Dispatch GETs.
  useLayoutEffect(() => {
    const wasVisible = wasOnDispatchRouteRef.current;
    wasOnDispatchRouteRef.current = onDispatchRoute;
    if (!onDispatchRoute) {
      reentryPendingRef.current = true;
      dispatchFenceRef.current.revoke();
      asyncEpochRef.current.revoke();
      // Do NOT revoke the admitted, same-actor read snapshot on an ordinary
      // dashboard navigation. Abort in-flight readers, and keep the workspace
      // warm just as Inventory does; a fresh signed refresh follows on return.
      // Closing action dialogs is still appropriate while the route is hidden.
      setIsInventoryModalOpen(false); setIsRadarModalOpen(false);
      setIsRouteModalOpen(false); setIsLifecycleModalOpen(false); setIsShortageModalOpen(false);
      setIsZoneModalOpen(false); setIsShopModalOpen(false);
      setIsBulkImportModalOpen(false); setIsSchedulingModalOpen(false);
      setIsBulkTransferModalOpen(false); setIsShowPostponedModalOpen(false);
      setIsZoneRecycleBinOpen(false); setShowRecycleBin(false);
      setIsEditMode(false); setHasUnsavedChanges(false); setSelectedShopIds([]);
      setInventoryRoute(null); setRadarRoute(null); setActiveRoute(null);
      setUnsavedTabPrompt(null);
    } else if (!wasVisible) {
      reentryPendingRef.current = true;
      setReentryPending(true);
      // Keep actual READ rows painted; refuse commands until fresh signed
      // tab data also settles after the capability recheck.
      setReentryReadPending(true);
      // Keep the old admitted read-only content visible while the real
      // capability refresh runs; unlike the previous implementation no
      // synthetic navigationVerified=false step clears an already warm page.
      // The access hook remains Backend-authoritative, with global focus
      // refetch semantics untouched. This is the one reentry authorization.
      let disposed = false;
      // Join any focus-triggered React Query request instead of cancelling it
      // and sending a second /inventory/access/me for the same session.
      void Promise.all([
        inventoryAccess.refetch({ cancelRefetch: false }),
        // Warehouse-scoped execution authority can be independently revoked
        // without removing company-wide Dispatch read. Refresh that exact
        // selected source too, never promote its old grant on route return.
        selectedSourceWarehouseId
          ? sourceAccess.refetch({ cancelRefetch: false })
          : Promise.resolve(),
      ]).finally(() => {
        if (!disposed && isDashboardSessionCurrent(session!)) {
          setNavigationVerified(true);
          reentryPendingRef.current = false;
          setReentryPending(false);
        }
      });
      return () => { disposed = true; };
    }
  }, [onDispatchRoute, inventoryAccess.refetch, sourceAccess.refetch,
    selectedSourceWarehouseId, session]);
  const canLaunch = Boolean(grants.launch && selectedSourceWarehouseId && sourceAccess.can('dispatch.execute') &&
    warehouses.some(w => w.id === selectedSourceWarehouseId && w.can_execute === true) &&
    vehicles.some(v => v.id === selectedVehicleId && v.can_execute === true));
  const [activeRoute, setActiveRoute] = useState<PendingRoute | null>(null);
  const [transferDriverId, setTransferDriverId] = useState("");

  const [isShortageModalOpen, setIsShortageModalOpen] = useState(false);
  const [shortageZoneId, setShortageZoneId] = useState("");
  const [shortageDriverId, setShortageDriverId] = useState("");
  const [shortageShopId, setShortageShopId] = useState("");
  const [shortageDraft, setShortageDraft] = useState<ShortageDraftRow[]>([]);
  const [editingShortageIds, setEditingShortageIds] = useState<string[]>([]); // IDs to delete on confirm

  const [isSchedulingModalOpen, setIsSchedulingModalOpen] = useState(false);
  const [schedulingType, setSchedulingType] = useState<"bulk" | "local">("bulk");
  const [selectedBulkZoneIds, setSelectedBulkZoneIds] = useState<string[]>([]);
  const [bulkZoneSearch, setBulkZoneSearch] = useState("");
  const [customDays, setCustomDays] = useState(14);
  const [schedulingForm, setSchedulingForm] = useState({ frequency: "7", startDate: "" });

  const [isZoneModalOpen, setIsZoneModalOpen] = useState(false);
  const [zoneSaveBusy, setZoneSaveBusy] = useState(false);
  const [zoneSaveUncertain, setZoneSaveUncertain] = useState(false);
  const zoneSaveFlightRef = useRef(false);
  const zoneSaveEvidenceRef = useRef<ZoneSaveEvidence | null>(null);
  const [scheduleBusy, setScheduleBusy] = useState(false);
  const scheduleFlightRef = useRef(false);
  const [scheduleFeedback, setScheduleFeedback] = useState<string | null>(null);
  const [zoneArchiveBusy, setZoneArchiveBusy] = useState(false);
  const [zoneArchiveUncertain, setZoneArchiveUncertain] = useState(false);
  const zoneArchiveFlightRef = useRef(false);
  const [zoneFormName, setZoneFormName] = useState("");
  const [editingZoneId, setEditingZoneId] = useState<string | null>(null);

  const [isShopModalOpen, setIsShopModalOpen] = useState(false);
  const [editingShopId, setEditingShopId] = useState<string | null>(null);
  const [shopForm, setShopForm] = useState<ShopFormState>(() => emptyShopForm(""));

  const [showRecycleBin, setShowRecycleBin] = useState(false);
  const [recycleSearchQuery, setRecycleSearchQuery] = useState("");
  const [isZoneRecycleBinOpen, setIsZoneRecycleBinOpen] = useState(false);
  const [isBulkImportModalOpen, setIsBulkImportModalOpen] = useState(false);
  const [zoneRecycleSearchQuery, setZoneRecycleSearchQuery] = useState("");
  const [archivedZones, setArchivedZones] = useState<Zone[]>([]);

  const [shopSearchQuery, setShopSearchQuery] = useState("");
  const [zoneSearchQueryMain, setZoneSearchQueryMain] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedShopIds, setSelectedShopIds] = useState<string[]>([]);
  const [isBulkTransferModalOpen, setIsBulkTransferModalOpen] = useState(false);
  const [targetTransferZoneId, setTargetTransferZoneId] = useState("");
  const [isShowPostponedModalOpen, setIsShowPostponedModalOpen] = useState(false);
  const consumeOwnerFocus = useCallback(() => setDispatchFocus(null), []);
  const openRouteOwner = useCallback((route: PendingRoute, intent: Exclude<DispatchNavigationIntent, { kind: "shortage-owner" }>) => {
    if (accessState !== "ready" || !grants.routes) return;
    setActiveTab("routes");
    if (intent.kind === "reservation-owner") {
      setRadarRoute(route);
      setRadarFocusTransferId(intent.transferId);
      setRadarOpenCancel(intent.openCancel);
      setIsRadarModalOpen(true);
      return;
    }
    if (intent.kind === "route-load") {
      setPendingRoutes((rows) => [...rows.filter((row) => row.id !== route.id), route]);
      setInventoryRoute(route);
      setIsInventoryModalOpen(true);
      return;
    }
    setArchiveRouteFocus(route.id);
    setPendingRoutes((rows) => [...rows.filter((row) => row.id !== route.id), route]);
    if (route.status === "postponed") setIsShowPostponedModalOpen(true);
  }, [accessState, grants.routes]);
  const openShortageOwner = useCallback((rows: Shortage[], shortage: Shortage) => {
    if (accessState !== "ready" || !grants.shortages) return;
    setShortages((previous) => [...rows, ...previous.filter((row) => !rows.some((fresh) => fresh.id === row.id))]);
    setArchiveShortageFocus(shortage.id);
    setIsShortageModalOpen(true);
  }, [accessState, grants.shortages]);
  useDispatchOwnerNavigation({ focus: dispatchFocus, onRoute: openRouteOwner, onShortage: openShortageOwner, onConsumed: consumeOwnerFocus });
  // +++ الدرع المعماري: فصل حالة السيرفر عن حالة الواجهة لمنع التلوث +++
  const [restorePromptShop, setRestorePromptShop] = useState<Shop | null>(null);

  // Snapshot of shops taken when entering edit mode — used for Cancel/revert
  const savedShopsRef = useRef<Shop[]>([]);
  const shortageMutationInFlightRef = useRef(false);
  const activeShortageEditRef = useRef(false);
  activeShortageEditRef.current = editingShortageIds.length > 0;

  const [isSuicideModalOpen, setIsSuicideModalOpen] = useState(false);
  const [zoneToKill, setZoneToKill] = useState<Zone | null>(null);
  const [confirmName, setConfirmName] = useState("");

  // Bind every source-warehouse lock decision to fresh, signed actor+warehouse
  // evidence. A transport failure must NOT masquerade as an active stocktake.
  const sourceWarehouseAudit = useSourceWarehouseAuditStatus({
    warehouseId: selectedSourceWarehouseId,
    actorKey: actorScope,
    enabled: onDispatchRoute && accessState === "ready" && dispatchReadState === "ready",
    fetchStatus: authenticatedFetch,
  });
  const isWarehouseLocked = sourceWarehouseAudit.state.kind === "locked";
  const isWarehouseOpen = sourceWarehouseAudit.state.kind === "active";
  const isWarehouseStatusLoading = sourceWarehouseAudit.state.kind === "checking" ||
    sourceWarehouseAudit.state.kind === "idle";
  const [vehicleInventoryLoadedForContext, setVehicleInventoryLoadedForContext] = useState<string | null>(null);
  const [vehicleInventoryLoadedForSelection, setVehicleInventoryLoadedForSelection] = useState<string | null>(null);
  const completedVehicleLoadRef = useRef<string | null>(null);
  const [vehicleInventoryReloadKey, setVehicleInventoryReloadKey] = useState(0);
  const [stockReview, setStockReview] = useState<{
    scope: string; requestId: string; phase: "loading" | "failed" | "review" | "accepted";
    changedUnits?: string[];
  } | null>(null);
  const stockRefreshRef = useRef<{
    scope: string; requestId: string;
    expected: Record<string, Quantity>; edits: Record<string, Quantity>;
    units: Record<string, RouteLoadUom>; names: Record<string, string>;
  } | null>(null);
  const processedLaunchRejection = useRef<string | null>(null);
  const activeRouteContext = pendingRoutes.find((route) => route.id === activeRoute?.id) ?? activeRoute;
  const vehicleLoadContext = JSON.stringify([presentationProductScope, selectedVehicleId, isRouteModalOpen
    ? [activeRouteContext?.id, activeRouteContext?.sourceWarehouseId] : selectedSourceWarehouseId]);
  const vehicleLoadScope = JSON.stringify([vehicleLoadContext, selectedZoneId, selectedDriverId]);
  const vehicleLoadSelectionContext = JSON.stringify([vehicleLoadScope, vehicleInventoryReloadKey]);
  const vehicleCustodyReady = Boolean(presentationProductScope && selectedVehicleId &&
    vehicleInventoryLoadedForContext === vehicleLoadContext &&
    vehicleInventoryLoadedForSelection === vehicleLoadSelectionContext);
  const routeLaunchActor = useMemo(() =>
    actorScope && Number.isSafeInteger(Number(selectedSourceWarehouseId)) &&
    Number(selectedSourceWarehouseId) > 0 &&
    Number.isSafeInteger(Number(selectedVehicleId)) && Number(selectedVehicleId) > 0
      ? { actorScope, warehouseId: Number(selectedSourceWarehouseId),
          vehicleId: Number(selectedVehicleId) }
      : null,
  [actorScope, selectedSourceWarehouseId, selectedVehicleId]);
  const routeLaunch = useRouteLaunchRecovery({
    actor: routeLaunchActor, session: session!,
    authorized: Boolean(canLaunch && dispatchReadState === "ready"),
    canPost: isWarehouseOpen,
    language: i18n.language, fetch: authenticatedFetch,
  });
  const routeLaunchPendingOwner = (() => {
    if (!actorScope || accessState !== "ready" || !grants.launch) return null;
    try { return readRouteLaunchPendingOwner(actorScope); }
    catch { return null; } // corrupt local state never authorizes an action
  })();
  const choicesRef = useRef({
    activeTab, zoneForShops: selectedZoneIdForZones, launchZone: selectedZoneId,
    driver: selectedDriverId, vehicle: selectedVehicleId, sourceWarehouse: selectedSourceWarehouseId,
  });
  choicesRef.current = {
    activeTab, zoneForShops: selectedZoneIdForZones, launchZone: selectedZoneId,
    driver: selectedDriverId, vehicle: selectedVehicleId, sourceWarehouse: selectedSourceWarehouseId,
  };
  // One generation fences role, actual source Warehouse and active route.
  // Zone/vehicle-specific reads also use their own abort/context identity.
  asyncEpochRef.current.update(JSON.stringify([
    actorScope, accessState, dispatchReadState, selectedSourceWarehouseId,
    activeRoute?.id, grants,
  ]));
  const captureUiRead = () => asyncEpochRef.current.capture();
  // D11: read authoritative published rules for the exact selected route.
  // No local Pricing/Tax/Rounding inference and no UUID until fresh READY.
  const commercialPreflight = useCommercialPreflight({
    actorScope,
    selection: {
      zoneId: selectedZoneId,
      driverId: selectedDriverId,
      vehicleId: selectedVehicleId,
      warehouseId: selectedSourceWarehouseId,
    },
    authorized: Boolean(onDispatchRoute && !returningToDispatch && !reentryPending && prepareLaunch &&
      accessState === "ready" && dispatchReadState === "ready" &&
      !inventoryAccess.isFetching && !sourceAccess.isFetching &&
      grants.launch && selectedSourceWarehouseId && launchResourcesReady &&
      sourceAccess.can("dispatch.execute") && !routeLaunchPendingOwner && !routeLaunch.hasUnresolved),
    current: () => Boolean(isDashboardSessionCurrent(session!) && onDispatchRoute &&
      !reentryPending && !inventoryAccess.isFetching && !sourceAccess.isFetching &&
      accessState === "ready" && dispatchReadState === "ready" &&
      grants.launch && launchResourcesReady && !dispatchDeniedRef.current),
    fetch: authenticatedFetch,
  });
  const launchResult = routeLaunch.result;
  const selectedRejection = !isRouteModalOpen && launchResult.kind === "rejected" &&
    launchResult.intent.source_location_id === Number(selectedSourceWarehouseId) &&
    launchResult.intent.vehicle_id === Number(selectedVehicleId) &&
    launchResult.intent.zone_id === Number(selectedZoneId) &&
    launchResult.intent.driver_id === Number(selectedDriverId) ? launchResult : null;
  const currentStockReview = stockReview?.scope === vehicleLoadScope ? stockReview : null;
  const pendingStockReview = (currentStockReview !== null && currentStockReview.phase !== "accepted") ||
    (selectedRejection?.rejection.code === "DISPATCH_VEHICLE_LOAD_CHANGED" &&
      currentStockReview?.requestId !== selectedRejection.requestId);

  const reloadStockForReview = useCallback(() => {
    const refresh = stockRefreshRef.current;
    if (!refresh || refresh.scope !== vehicleLoadScope) return;
    completedVehicleLoadRef.current = null;
    setVehicleInventoryLoadedForSelection(null);
    setStockReview({ scope: refresh.scope, requestId: refresh.requestId, phase: "loading" });
    setVehicleInventoryReloadKey(key => key + 1);
  }, [vehicleLoadScope]);

  useEffect(() => {
    if (stockRefreshRef.current?.scope !== vehicleLoadScope) stockRefreshRef.current = null;
    setStockReview(previous => previous?.scope === vehicleLoadScope ? previous : null);
  }, [vehicleLoadScope]);

  const { refresh: refreshLaunchPreflight } = commercialPreflight;
  const { retry: retrySourceWarehouseAudit } = sourceWarehouseAudit;
  useEffect(() => {
    if (!onDispatchRoute || !selectedRejection || processedLaunchRejection.current === selectedRejection.requestId) return;
    const { requestId, rejection: { code }, intent } = selectedRejection;
    if (code === "DISPATCH_VEHICLE_LOAD_CHANGED") {
      if (!vehicleCustodyReady) return;
      // Keep actual edits. Quantities merely prefilled from the old custody
      // snapshot follow the new read instead of creating unintended movements.
      const edits = Object.fromEntries([...new Set([
        ...Object.keys(routeLoadCurrent), ...Object.keys(routeLoadTargets),
      ])].map(id => [id, routeLoadTargets[id] ?? "0"]).filter(([id, target]) =>
        target !== (routeLoadCurrent[id] ?? "0")));
      stockRefreshRef.current = {
        scope: vehicleLoadScope, requestId, expected: intent.expected_inventory_base,
        edits, units: routeLoadUnits, names: routeLoadNames,
      };
      reloadStockForReview();
    } else if (routeResourceRejectionCopy[code] || [
      "ZONE_RESERVED_BY_OTHER_ROUTE", "LIVE_LEGACY_RESOURCE_CONFLICT", "LIVE_PERIOD_RESOURCE_CONFLICT",
      "TARGET_FIELD_IDENTITY_UNVERIFIED", "VEHICLE_CURRENT_CUSTODIAN_NOT_ACCEPTED",
    ].includes(code)) {
      setCustodyAvailabilityRevision(revision => revision + 1);
    } else if (code === "DISPATCH_LOAD_STOCKTAKE") {
      retrySourceWarehouseAudit();
      refreshLaunchPreflight();
    } else if (code === "DISPATCH_LOAD_VEHICLE_RESERVED" ||
        /^(PRICE_|PRICING_|TAX_|OFFER_|ROUNDING_|COMMERCIAL_)/.test(code)) {
      refreshLaunchPreflight();
    }
    processedLaunchRejection.current = requestId;
  }, [onDispatchRoute, selectedRejection, vehicleCustodyReady, vehicleLoadScope, routeLoadCurrent, routeLoadTargets,
    routeLoadUnits, routeLoadNames, reloadStockForReview, refreshLaunchPreflight, retrySourceWarehouseAudit]);

  // A verified original UUID receipt is business truth, even when its first
  // HTTP 201 disappeared. Clear ONLY the original D10 route-load draft.
  useEffect(() => {
    const outcome = routeLaunch.result;
    if (outcome.kind !== "committed" || !actorScope ||
        accessState !== "ready" || dispatchReadState !== "ready" ||
        !grants.launch || !isDashboardSessionCurrent(session!)) return;
    const admitted = captureUiRead();
    if (!routeLaunch.acknowledge(outcome.requestId)) return;
    const original = outcome.intent;
    clearRouteLoadDraft(actorScope, String(original.source_location_id),
      String(original.vehicle_id), String(original.zone_id), String(original.driver_id));
    if (selectedSourceWarehouseId === String(original.source_location_id) &&
        selectedVehicleId === String(original.vehicle_id) &&
        selectedZoneId === String(original.zone_id) &&
        selectedDriverId === String(original.driver_id)) {
      setSelectedZoneId(""); setSelectedDriverId(""); setSelectedVehicleId("");
      setRouteLoadTargets({});
    }
    toast.success(routeLaunchText(i18n.language, "committed"));
    if (grants.routes) {
      void authenticatedFetch("/dispatch/active_routes", { cache: "no-store" })
        .then(data => { if (admitted()) setPendingRoutes(Array.isArray(data) ? data : []); })
        .catch(() => undefined); // receipt already proved commit; list is presentation only
    }
  }, [routeLaunch.result, actorScope, accessState, dispatchReadState,
    grants.launch, grants.routes, session, authenticatedFetch,
    selectedSourceWarehouseId, selectedVehicleId, selectedZoneId, selectedDriverId, i18n.language]);
  useEffect(() => {
    const revoke = () => asyncEpochRef.current.revoke();
    window.addEventListener("inventory-permission-denied", revoke);
    return () => window.removeEventListener("inventory-permission-denied", revoke);
  }, []);

  useEffect(() => {
    if (!actorScope || accessState !== "ready" || dispatchReadState !== "ready" ||
        hydratedScopeRef.current !== actorScope || !isDashboardSessionCurrent(session!)) return;
    writeDispatchPreferences(actorScope, {
      activeTab: tabAllowed(activeTab) ? activeTab : "routes",
      zoneForShops: selectedZoneIdForZones, launchZone: selectedZoneId,
      driver: selectedDriverId, vehicle: selectedVehicleId,
      sourceWarehouse: selectedSourceWarehouseId,
    });
  }, [
    actorScope, accessState, dispatchReadState, activeTab, selectedZoneIdForZones,
    selectedZoneId, selectedDriverId, selectedVehicleId, selectedSourceWarehouseId,
    grants, session,
  ]);

  useEffect(() => {
    if (!actorScope || accessState !== "ready" || dispatchReadState !== "ready" ||
        !grants.shortages || !grants.shortageCreate || !grants.routes ||
        !isShortageModalOpen || editingShortageIds.length > 0 || shortageMutationInFlightRef.current ||
        !shortageZoneId || !shortageShopId || !shortageDraft.length) return;
    if (!zones.some(zone => zone.id === shortageZoneId) ||
        !shops.some(shop => shop.id === shortageShopId && shop.zoneId === shortageZoneId && !shop.archived) ||
        (shortageDriverId && !drivers.some(driver => driver.id === shortageDriverId))) return;
    saveShortageDraft(actorScope, {
      zoneId: shortageZoneId, shopId: shortageShopId, driverId: shortageDriverId, rows: shortageDraft,
    });
  }, [actorScope, accessState, dispatchReadState, grants, isShortageModalOpen,
    editingShortageIds, shortageZoneId, shortageShopId, shortageDriverId, shortageDraft, zones, shops, drivers]);

  useEffect(() => {
    if (!actorScope || accessState !== "ready" || dispatchReadState !== "ready" || !grants.launch ||
        !vehicleCustodyReady || pendingStockReview || isRouteModalOpen || !selectedSourceWarehouseId ||
        !selectedVehicleId || !selectedZoneId || !selectedDriverId) return;
    saveRouteLoadDraft(actorScope, selectedSourceWarehouseId, selectedVehicleId,
      selectedZoneId, selectedDriverId, routeLoadCurrent, routeLoadTargets, routeLoadUnits);
  }, [actorScope, accessState, dispatchReadState, grants.launch, vehicleCustodyReady,
    pendingStockReview, isRouteModalOpen, selectedSourceWarehouseId, selectedVehicleId,
    selectedZoneId, selectedDriverId, routeLoadCurrent, routeLoadTargets, routeLoadUnits]);

  const changeSourceWarehouse = (warehouseId: string) => {
    if (warehouseId === selectedSourceWarehouseId) return;
    asyncEpochRef.current.revoke();
    setSelectedSourceWarehouseId(warehouseId);
    // A different Warehouse is a new launch intent; never carry stale product targets.
    setSelectedZoneId(""); setSelectedDriverId(""); setSelectedVehicleId("");
    setRouteLoadCurrent({}); setRouteLoadTargets({}); setRouteLoadUnits({}); setRouteLoadNames({});
    setVehicleInventoryLoadedForContext(null);
    setVehicleInventoryLoadedForSelection(null);
    completedVehicleLoadRef.current = null;
  };

  const clearDispatchPrivateState = useCallback(() => {
    setZones([]); setShops([]); setShortages([]); setPendingRoutes([]);
    setDrivers([]); setVehicles([]); setWarehouses([]); setArchivedZones([]);
    savedShopsRef.current = [];
    setSelectedShopIds([]); setIsEditMode(false); setHasUnsavedChanges(false);
    hydratedScopeRef.current = null;
    launchReadRef.current = null;
    setLaunchShopsReady(false);
    shortageDraftHydratedRef.current = null;
    setReadParts({ init: false, shops: false, routes: false, shortages: false });
    asyncEpochRef.current.revoke();
    setActiveTab("routes"); setSelectedZoneIdForZones(""); setSelectedZoneId("");
    setSelectedDriverId(""); setSelectedVehicleId(""); setSelectedSourceWarehouseId("");
    setVehicleInventoryLoadedForContext(null);
    setVehicleInventoryLoadedForSelection(null);
    completedVehicleLoadRef.current = null;
    setShortageZoneId(""); setShortageShopId(""); setShortageDriverId("");
    setShopForm(emptyShopForm("")); setEditingShopId(null);
    setZoneFormName(""); setEditingZoneId(null);
    setZoneSaveBusy(false);setZoneSaveUncertain(false);
    zoneSaveEvidenceRef.current=null;zoneSaveFlightRef.current=false;
    setScheduleBusy(false);setScheduleFeedback(null);scheduleFlightRef.current=false;
    setZoneArchiveBusy(false);setZoneArchiveUncertain(false);zoneArchiveFlightRef.current=false;
    setSelectedBulkZoneIds([]); setTargetTransferZoneId("");
    setZoneToKill(null); setConfirmName("");
    setInventoryRoute(null); setRadarRoute(null); setRadarFocusTransferId(null);
    setTransferDriverId(""); setUnsavedTabPrompt(null);
    setRouteLoadCurrent({}); setRouteLoadTargets({}); setRouteLoadNames({}); setRouteLoadUnits({});
    setShortageDraft([]); setEditingShortageIds([]);
    setIsShortageModalOpen(false); setIsZoneModalOpen(false); setIsShopModalOpen(false);
    setIsBulkImportModalOpen(false); setIsSchedulingModalOpen(false);
    setIsZoneRecycleBinOpen(false); setShowRecycleBin(false); setIsBulkTransferModalOpen(false);
    setIsRouteModalOpen(false); setIsLifecycleModalOpen(false); setLifecycleRoute(null);
    setIsShowPostponedModalOpen(false);
    setIsRadarModalOpen(false); setIsInventoryModalOpen(false);
    setRestorePromptShop(null); setIsSuicideModalOpen(false);
    setActiveRoute(null); setArchiveRouteFocus(null); setArchiveShortageFocus(null);
    setConfirmDialog({ isOpen: false, title: "", message: "", onConfirm: () => {} });
  }, []);

  const fetchInitialData = useCallback((requestedTab?: TabId) => {
    // First signed actor admission must load the actor's actual saved tab,
    // not the temporary default Routes tab. Otherwise a saved Launch/Zones
    // workspace could never receive its own Shops read until clicked again.
    const saved = actorScope && hydratedScopeRef.current !== actorScope
      ? readDispatchPreferences(actorScope) : choicesRef.current;
    const preferred = saved.activeTab;
    const desired = requestedTab === "routes" || requestedTab === "launch" || requestedTab === "zones"
      ? requestedTab : preferred;
    const tab: TabId = desired === "launch" && !grants.launch ? "routes"
      : desired === "zones" && !grants.zones ? "routes" : desired;
    const snapshot = captureDashboardSession();
    const admission = dispatchFenceRef.current.start(() => isDashboardSessionCurrent(snapshot));
    if (accessState !== "ready" || !actorScope) {
      admission.abort();
      if (accessState === "ready" && !actorScope) {
        dispatchDeniedRef.current = true;
        dispatchFenceRef.current.revoke();
        clearDispatchPrivateState();
        setDispatchReadState("denied");
      }
      return admission;
    }
    // Each response is published only while the ORIGINAL signed read fence is
    // current. A slow Shops GET can neither delay Routes nor restore old rows.
    let freshInit: DispatchInitPayload | null = null;
    let freshShops: Shop[] | null = null;
    const warmLaunch = tab === "routes" && grants.launch &&
      Boolean(saved.launchZone && saved.driver && saved.vehicle && saved.sourceWarehouse);
    launchReadRef.current = grants.launch && (tab !== "routes" || warmLaunch) ? admission : null;
    setLaunchShopsReady(false);
    const onReadError = (error: unknown) => {
      if (!admission.isCurrent()) return;
      const status = (error as { status?: number } | null)?.status;
      dispatchDeniedRef.current = true;
      dispatchFenceRef.current.revoke();
      clearDispatchPrivateState();
      setReentryReadPending(false);
      setDispatchReadState(status === 401 || status === 403 ? "denied" : "error");
    };
    void loadDispatchRead({
      fetch: authenticatedFetch, grants, tab,
      warmLaunch: warmLaunch ? { onError: error => {
        launchReadRef.current = null;
        const status = (error as { status?: number } | null)?.status;
        if (status === 401 || status === 403 || choicesRef.current.activeTab === "launch") {
          onReadError(error);
        }
      } } : undefined,
      signal: admission.signal, isCurrent: admission.isCurrent,
      onData: () => {}, // older atomic callers retain their contract
      onPart: (kind, raw) => {
        if (!admission.isCurrent()) return;
        if (kind === "init") {
          const data = (raw ?? {}) as DispatchInitPayload;
          freshInit = data;
          const sorted = sortZones(Array.isArray(data.zones) ? data.zones : []);
          const nextDrivers = Array.isArray(data.drivers) ? data.drivers : [];
          const nextVehicles = Array.isArray(data.vehicles) ? data.vehicles : [];
          const nextWarehouses = Array.isArray(data.warehouses) ? data.warehouses : [];
          setZones(sorted);
          setShopScope(data.shopScope === "company" ? "company" : "authorized_routes");
          setDrivers(nextDrivers); setVehicles(nextVehicles); setWarehouses(nextWarehouses);
          const hydrate = hydratedScopeRef.current !== actorScope;
          if (hydrate) clearLegacyDispatchPreferences();
          const prefs = hydrate ? readDispatchPreferences(actorScope) : choicesRef.current;
          const valid = reconcileDispatchPreferences(prefs, {
            zones: sorted, drivers: nextDrivers, vehicles: nextVehicles, warehouses: nextWarehouses,
          }, grants.launch);
          if (hydrate) {
            setActiveTab(valid.activeTab === "launch" && !grants.launch ? "routes" : valid.activeTab);
            hydratedScopeRef.current = actorScope;
          }
          setSelectedZoneIdForZones(current => hydrate || current === prefs.zoneForShops ? valid.zoneForShops : current);
          setSelectedZoneId(current => hydrate || current === prefs.launchZone ? valid.launchZone : current);
          setSelectedDriverId(current => hydrate || current === prefs.driver ? valid.driver : current);
          setSelectedVehicleId(current => hydrate || current === prefs.vehicle ? valid.vehicle : current);
          setSelectedSourceWarehouseId(current => hydrate || current === prefs.sourceWarehouse ? valid.sourceWarehouse : current);
        } else if (kind === "shops") {
          freshShops = grants.routes ? normalizeShops(raw) : [];
          setShops(freshShops);
          setLaunchShopsReady(true);
          if (tab === "launch" && freshInit !== null) setReentryReadPending(false);
        } else if (kind === "routes") {
          setPendingRoutes(grants.routes && Array.isArray(raw) ? raw : []);
        } else if (kind === "shortages") {
          setShortages(grants.shortages && Array.isArray(raw) ? raw : []);
        }
        setReadParts(previous => ({ ...previous, [kind]: true }));
      },
      onReady: () => {
        if (!admission.isCurrent()) return;
        // Only recover a private shortage draft after both current signed
        // source reads exist; Routes and Launch do NOT need an all-Shops GET.
        if (tab === "zones" && freshInit && freshShops &&
            grants.shortages && grants.shortageCreate && grants.routes &&
            shortageDraftHydratedRef.current !== actorScope &&
            !activeShortageEditRef.current) {
          const restored = restoreShortageDraft(actorScope,
            sortZones(Array.isArray(freshInit.zones) ? freshInit.zones : []),
            freshShops, Array.isArray(freshInit.drivers) ? freshInit.drivers : []);
          if (restored) {
            setShortageZoneId(restored.zoneId); setShortageShopId(restored.shopId);
            setShortageDriverId(restored.driverId); setShortageDraft(restored.rows);
          } else clearShortageDraft(actorScope);
          shortageDraftHydratedRef.current = actorScope;
        }
        dispatchDeniedRef.current = false;
        setDispatchReadState("ready");
        // In Launch the shops response is a separate mandatory POST gate.
        if (tab !== "launch" || freshShops !== null) setReentryReadPending(false);
      },
      onError: onReadError,
    });
    return admission;
  }, [authenticatedFetch, accessState, grants, clearDispatchPrivateState, actorScope]);

  useEffect(() => {
    if (accessState === "ready") return;
    // A fresh permission read must hide all previously authorized rows BEFORE
    // it resolves. A soft window-focus refetch is not a logout, however:
    // retaining only non-rendered selector/draft state prevents four selectors,
    // the current tab and pending D07 recovery from restarting every focus.
    dispatchFenceRef.current.revoke();
    asyncEpochRef.current.revoke();
    if (accessState === "loading") {
      // Do not destroy React's in-memory rows on a normal focus/route return.
      // Read-admission bits and tabReady mask all private data until the fresh
      // exact-actor Bearer response. Actual 401/403 clears everything below.
      setReadParts({ init: false, shops: false, routes: false, shortages: false });
      setDispatchReadState("loading");
      return;
    }
    // Actual 401/403, malformed principal, or failed authorization still
    // destroys ALL private state including drafts and dialog identities.
    clearDispatchPrivateState();
    setDispatchReadState(accessState);
  }, [accessState, clearDispatchPrivateState]);

  // D15: React Query already sends one fresh /inventory/access/me on genuine
  // browser focus, then the authorized realtime effect below starts ONE admitted
  // Dispatch read. The old blur/focus listener raced this check and launched a
  // duplicate four-endpoint read; do not reintroduce it.

  // The dedicated scoped hook refetches on actual Dispatch reentry, warehouse
  // selection, actor change, and explicit retry; it never bypasses PG16 guards.

  // Realtime dispatch updates: authenticate each reconnect with the latest token
  // and coalesce event bursts into one dashboard refresh.
  useEffect(() => {
    if (!onDispatchRoute || reentryPending || reentryPendingRef.current ||
        accessState !== "ready" || !actorScope || dispatchDeniedRef.current) return;
    const session = captureDashboardSession();
    let disposed = false;
    const current = () => !disposed && isDashboardSessionCurrent(session);
    const controller = fetchInitialData();
    if (!isCompanyOwner) {
      // Company-wide websocket events remain admin-only. Scoped readers refresh
      // through authorized HTTP queries without joining the company event stream.
      let pending: AbortController | undefined;
      const timer = window.setInterval(() => {
        if (!current() || document.visibilityState !== 'visible') return;
        pending?.abort();
        pending = fetchInitialData();
      }, 30000);
      const stop = () => {
        disposed = true;
        controller.abort(); pending?.abort(); window.clearInterval(timer);
      };
      const unsubscribe = subscribeDashboardSession(() => { if (!current()) stop(); });
      return () => { unsubscribe(); stop(); };
    }
    const apiUrl = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

    let ws: WebSocket | undefined;
    let reconnectTimer: ReturnType<typeof setTimeout> | undefined;
    let refreshTimer: ReturnType<typeof setTimeout> | undefined;
    let realtimeRefreshController: AbortController | null = null;
    let retryCount = 0;
    let workerAlertTimer: ReturnType<typeof setTimeout> | undefined;
    const displayedAlerts = new Set<string | number>();
    const workerAlerts = new Map<
      string,
      { count: number; message: string; severity: "warning" | "error" }
    >();

    let unsubscribe = () => {};
    const stop = () => {
      disposed = true;
      unsubscribe();
      controller.abort();
      realtimeRefreshController?.abort();
      if (reconnectTimer) clearTimeout(reconnectTimer);
      if (refreshTimer) clearTimeout(refreshTimer);
      if (workerAlertTimer) clearTimeout(workerAlertTimer);
      workerAlerts.clear();
      displayedAlerts.forEach((id) => toast.dismiss(id));
      displayedAlerts.clear();
      if (ws) {
        ws.onclose = null;
        ws.close();
        ws = undefined;
      }
    };
    const live = () => {
      if (current()) return true;
      stop();
      return false;
    };

    const flushWorkerAlerts = () => {
      if (!live()) return;
      workerAlerts.forEach(({ count, message, severity }, eventName) => {
        const rendered =
          count > 1 ? `${message} (+${count - 1} تنبيهات أخرى)` : message;
        const id = `dispatch-worker-${session.generation}-${eventName}`;
        displayedAlerts.add(id);
        if (severity === "warning") toast.warning(rendered, { id });
        else toast.error(rendered, { id });
      });
      workerAlerts.clear();
      workerAlertTimer = undefined;
    };

    const queueWorkerAlert = (eventName: string, message: string) => {
      if (!live()) return;
      const severity: "warning" | "error" =
        eventName === "STALE_HANDSHAKE_WARNING" ||
        eventName === "STALE_SESSION_WARNING"
          ? "warning"
          : "error";
      const previous = workerAlerts.get(eventName);
      workerAlerts.set(eventName, {
        count: (previous?.count || 0) + 1,
        message,
        severity,
      });
      if (workerAlertTimer) clearTimeout(workerAlertTimer);
      workerAlertTimer = setTimeout(flushWorkerAlerts, 500);
    };

    const scheduleRealtimeRefresh = () => {
      if (!live()) return;
      if (refreshTimer) clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        if (!live()) return;
        realtimeRefreshController?.abort();
        realtimeRefreshController = fetchInitialData();
      }, 300);
    };

    const connectWS = () => {
      if (!live()) return;
      if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;
      const token = localStorage.getItem("admin_token");
      if (!apiUrl || !token) return;

      const wsUrl =
        apiUrl.replace(/^http/, "ws") +
        `/ws/dispatch`;
      const socket = new WebSocket(wsUrl);
      ws = socket;

      socket.onmessage = (event) => {
        if (!live() || ws !== socket) return;
        try {
          const parsed: unknown = JSON.parse(event.data);
          if (typeof parsed !== "object" || parsed === null) return;
          const data = parsed as WorkerRealtimeEvent;
          if (!data.event || data.event === "WS_AUTHENTICATED") return;

          const isWorkerAlert =
            data.event === "STALE_HANDSHAKE_WARNING" ||
            data.event === "STALE_HANDSHAKE_CRITICAL" ||
            data.event === "STALE_SESSION_WARNING" ||
            data.event === "STALE_SESSION_CRITICAL" ||
            data.event === "INTEGRITY_ALERT";

          if (isWorkerAlert && data.message) {
            queueWorkerAlert(data.event, data.message);
          } else {
            scheduleRealtimeRefresh();
          }
        } catch (err) {
          console.error("WS Parse error", err);
        }
      };

      socket.onclose = () => {
        if (!live() || ws !== socket) return;
        ws = undefined;
        if (document.visibilityState === "hidden") return;
        const backoff = Math.min(1000 * Math.pow(2, retryCount), 30000);
        retryCount += 1;
        reconnectTimer = setTimeout(connectWS, backoff);
      };
      socket.onopen = () => {
        if (!live() || ws !== socket) { socket.close(); return; }
        const liveToken = localStorage.getItem("admin_token");
        if (!liveToken) {
          socket.close();
          return;
        }
        socket.send(JSON.stringify({ type: "auth", token: liveToken }));
        retryCount = 0;
      };
      socket.onerror = () => { if (!current()) stop(); };
    };

    unsubscribe = subscribeDashboardSession(() => { if (!current()) stop(); });
    connectWS();

    const handleVisChange = () => {
      if (!live()) return;
      if (
        document.visibilityState === "visible" &&
        (!ws || ws.readyState === WebSocket.CLOSED)
      ) {
        retryCount = 0;
        connectWS();
      }
    };
    document.addEventListener("visibilitychange", handleVisChange);

    return () => {
      unsubscribe();
      stop();
      document.removeEventListener("visibilitychange", handleVisChange);
    };
  }, [fetchInitialData, isCompanyOwner, accessState, actorScope,
    onDispatchRoute, reentryPending]);

  useEffect(() => {
    if (!selectedVehicleId) {
      setRouteLoadCurrent({});
      setRouteLoadTargets({});
      setRouteLoadUnits({});
      setRouteLoadNames({});
      setVehicleInventoryLoadedForContext(null);
      setVehicleInventoryLoadedForSelection(null);
      completedVehicleLoadRef.current = null;
      return;
    }
    // A same-session dashboard return must not erase verified custody and
    // force an identical GET. Authorization still gates every command.
    if (accessState !== "ready" || dispatchReadState !== "ready" || !actorScope) return;
    if (completedVehicleLoadRef.current === vehicleLoadSelectionContext) return;

    setRouteLoadCurrent({});
    setRouteLoadTargets({});
    setRouteLoadUnits({});
    setRouteLoadNames({});
    const refresh = stockRefreshRef.current?.scope === vehicleLoadScope ? stockRefreshRef.current : null;
    const requestedVehicleId = selectedVehicleId;
    const requestedZoneId = selectedZoneId;
    const requestedDriverId = selectedDriverId;
    const controller = new AbortController();
    setVehicleInventoryLoadedForContext(null);
    setVehicleInventoryLoadedForSelection(null);
    completedVehicleLoadRef.current = null;

    const admitted = captureUiRead();
    const selectedRead = () => !controller.signal.aborted && admitted() &&
      choicesRef.current.vehicle === requestedVehicleId &&
      choicesRef.current.launchZone === requestedZoneId &&
      choicesRef.current.driver === requestedDriverId;
    authenticatedFetch(`/dispatch/inventory/${requestedVehicleId}`, {
      signal: controller.signal, cache: "no-store",
    })
      .then(async (data) => {
        if (!selectedRead()) return;
        if (!Array.isArray(data)) {
          throw new Error("DISPATCH_UOM_METADATA_INVALID");
        }
        // Only canonical base-unit evidence feeds the explicit Load editor.
        const precise = parseRouteLoadVehicleInventory(data);
        if (!isRouteModalOpen && actorScope && grants.launch) {
          // Draft targets can include SKUs omitted from the positive stock read.
          // A bounded signed UOM lookup runs only for such a stored draft.
          const missing = refresh
            ? Object.keys(refresh.edits).filter(id => !precise.units[id])
            : routeLoadDraftMissingUnits(actorScope, selectedSourceWarehouseId,
              requestedVehicleId, requestedZoneId, requestedDriverId, precise.current, precise.units);
          for (let offset = 0; offset < missing.length; offset += 100) {
            const query = new URLSearchParams({ vehicle_id: requestedVehicleId });
            for (const id of missing.slice(offset, offset + 100)) query.append("product_ids", id);
            const metadata = await authenticatedFetch(`/dispatch/route-load/uom?${query.toString()}`, {
              signal: controller.signal, cache: "no-store",
            });
            if (!selectedRead()) return;
            Object.assign(precise.units, parseRouteLoadUomWindow(metadata));
          }
        }
        setRouteLoadCurrent(precise.current);
        const saved = !refresh && !isRouteModalOpen && actorScope && grants.launch
          ? restoreRouteLoadDraft(actorScope, selectedSourceWarehouseId, selectedVehicleId,
              selectedZoneId, selectedDriverId, precise.current, precise.units)
          : null;
        const targets = saved ?? { ...precise.current };
        const names = Object.fromEntries(data.map((raw) => {
          const item = raw as VehicleInventoryPayload & { product_name?: string };
          return [String(item.product_id), String(item.product_name || item.product_id)];
        }));
        if (refresh) {
          const changedUnits: string[] = [];
          for (const [id, target] of Object.entries(refresh.edits)) {
            const unit = precise.units[id];
            const previous = refresh.units[id];
            const unchanged = unit && previous && routeLoadUomIdentity(unit) === routeLoadUomIdentity(previous);
            targets[id] = unchanged ? target : INVALID_ROUTE_LOAD_TARGET;
            if (refresh.names[id] && unit) names[id] ??= refresh.names[id];
            if (!unchanged) changedUnits.push(id);
          }
          const stockChanged = [...new Set([...Object.keys(refresh.expected), ...Object.keys(precise.current)])]
            .some(id => (refresh.expected[id] ?? "0") !== (precise.current[id] ?? "0"));
          stockRefreshRef.current = null;
          setStockReview({
            scope: refresh.scope, requestId: refresh.requestId,
            phase: stockChanged || changedUnits.length ? "review" : "accepted", changedUnits,
          });
        }
        setRouteLoadTargets(targets);
        setRouteLoadUnits(precise.units);
        setRouteLoadNames(names);
        completedVehicleLoadRef.current = vehicleLoadSelectionContext;
        setVehicleInventoryLoadedForContext(vehicleLoadContext);
        setVehicleInventoryLoadedForSelection(vehicleLoadSelectionContext);
      })
      .catch((err: unknown) => {
        if (!selectedRead()) return;
        setVehicleInventoryLoadedForContext(null);
        setVehicleInventoryLoadedForSelection(null);
        completedVehicleLoadRef.current = null;
        if (refresh) setStockReview({ scope: refresh.scope, requestId: refresh.requestId, phase: "failed" });
        else toast.error(apiErrorMessage(err, t("dispatchAdjustLoad.loadError")));
      });

    return () => controller.abort();
  }, [selectedVehicleId, selectedZoneId, selectedDriverId, vehicleLoadContext,
    vehicleLoadScope, vehicleLoadSelectionContext, actorScope, accessState, dispatchReadState,
    authenticatedFetch, t]);

  useEffect(() => { setIsEditMode(false); setSelectedShopIds([]); setHasUnsavedChanges(false); }, [activeTab]);

  // +++ المحرك الصاروخي O(1): حساب النواقص لكل مندوب مرة واحدة فقط بدل حسابها داخل الـ Loop +++
  const driverShortagesMap = useMemo(() => {
    if (accessState !== "ready" || !grants.shortages) return {};
    const map: Record<string, Set<string>> = {};
    shortages.forEach(s => {
      if (s.status === "pending" && s.driverId) {
        if (!map[s.driverId]) map[s.driverId] = new Set();
        map[s.driverId].add(s.shopId);
      }
    });
    const countMap: Record<string, number> = {};
    for (const driverId in map) {
      countMap[driverId] = map[driverId].size;
    }
    return countMap;
  }, [shortages, accessState, grants.shortages]);

  // Shop order is a cohesive page-owned feature, not a new DispatchBoard workflow.
  const readShopOrderSnapshot = useCallback(
    async (): Promise<Shop[]> =>
      normalizeShops(await authenticatedFetch("/dispatch/shops", { cache: "no-store" })),
    [authenticatedFetch],
  );
  const { save: handleSaveReorder, cancel: handleCancelReorder, needsReconciliation, recoveryBlocked } = useShopOrderCommit({
    draft: shops, baseline: savedShopsRef, zoneId: selectedZoneIdForZones,
    language: i18n.language, saving: isSaving, setSaving: setIsSaving,
    setShops, setDirty: setHasUnsavedChanges, setEditMode: setIsEditMode,
    recoveryScope: productScope, setZoneId: setSelectedZoneIdForZones,
    clearSelection: () => setSelectedShopIds([]),
    send: changes => authenticatedFetch("/dispatch/shops/bulk_update", {
      method: "PUT", body: JSON.stringify(changes),
    }),
    read: readShopOrderSnapshot,
  });
  const { changeSequence: changeShopSequence, drop: dropShopInZone } = useShopOrderDraft({
    shops, zoneId: selectedZoneIdForZones, baseline: savedShopsRef,
    setShops, setDirty: setHasUnsavedChanges, saving: isSaving || recoveryBlocked,
    recoveryScope: productScope, uncertain: needsReconciliation && !recoveryBlocked,
  });

  const fetchArchivedZones = async () => {
    const admitted = captureUiRead();
    try {
      const data = await authenticatedFetch("/dispatch/zones/archived");
      if (!admitted()) return;
      if (!Array.isArray(data)) {
        throw new Error("استجابة أرشيف المناطق غير صالحة.");
      }
      setArchivedZones(
        data.map((raw) => {
          const zone = raw as ArchivedZonePayload;
          return {
            id: String(zone.id),
            name: zone.name,
            scheduleStatus: "null",
            startDate: "",
            intervalDays: null,
            shopsCount: 0,
          } as Zone;
        })
      );
    } catch (err: unknown) {
      if (!admitted()) return;
      toast.error("خطأ في جلب أرشيف المناطق: " + getErrorMessage(err));
    }
  };

  const handleRestoreZone = async (zoneId: string) => {
    const admitted = captureUiRead();
    try {
      await authenticatedFetch(`/dispatch/zones/${zoneId}/restore`, {
      method: "PUT",
      body: JSON.stringify({
        mode: "shops_archived_by_same_zone",
      }),
    });

      if (!admitted()) return;
      const [initRaw, shopsRaw] = await Promise.all([
        authenticatedFetch("/dispatch/init"),
        authenticatedFetch("/dispatch/shops"),
      ]);
      if (!admitted()) return;
      const initData = initRaw as DispatchInitPayload;
      setZones(sortZones(Array.isArray(initData.zones) ? initData.zones : []));
      setShops(normalizeShops(shopsRaw));
      setArchivedZones((prev) => prev.filter((zone) => zone.id !== zoneId));

      toast.success("تم استعادة المنطقة بنجاح");
      if (archivedZones.length <= 1) setIsZoneRecycleBinOpen(false);
    } catch (err: unknown) {
      if (!admitted()) return;
      toast.error("خطأ في الاستعادة: " + getErrorMessage(err));
    }
  };

  const openDispatchTab = useCallback((tab: TabId) => {
    choicesRef.current.activeTab = tab;
    setActiveTab(tab);
    // Zones still establish their own current Shop/finance read boundary.
    // Launch can join a signed read which already covers both Init and Shops.
    if (tab !== "launch" || !launchReadRef.current?.isCurrent()) fetchInitialData(tab);
  }, [fetchInitialData]);

  // Helper: handle tab switch with dirty-state guard
  const handleTabChange = useCallback((tabId: TabId) => {
    if (tabId === activeTab) return;
    if (hasUnsavedChanges || needsReconciliation) {
      setUnsavedTabPrompt(tabId); // تفعيل النافذة الذكية بدل العادية
      return;
    }
    openDispatchTab(tabId);
  }, [activeTab, hasUnsavedChanges, needsReconciliation, openDispatchTab]);

  const handleDispatchRoute = async () => {
    const admitted = captureUiRead();
    const visit = launchTabVisit.current;
    const inLaunchTab = () => choicesRef.current.activeTab === "launch" &&
      launchTabVisit.current === visit;
    if (!inLaunchTab()) return;
    if (!launchResourcesReady || !launchShopsReady) {
      toast.error(t("dispatchRouteLoad.unavailable"));
      return;
    }
    if (routeLaunch.busy || routeLaunch.hasUnresolved) {
      toast.info(routeLaunch.message);
      return;
    }
    if (!canLaunch) {
      toast.error(preflightCopy(i18n.language, "denied"));
      return;
    }
    if (
      !selectedZoneId ||
      !selectedDriverId ||
      !selectedVehicleId ||
      !selectedSourceWarehouseId
    ) {
      return toast.error(t("dispatchRouteLoad.selectResources"));
    }
    if (sourceWarehouseAudit.state.kind === "unverified") {
      return toast.error(t("dispatchRouteLoad.warehouseUnverified"));
    }
    if (isWarehouseStatusLoading) {
      return toast.info(t("dispatchRouteLoad.warehouseChecking"));
    }
    if (isWarehouseLocked) {
      return toast.error(t("dispatchRouteLoad.warehouseLocked"));
    }
    if (!isWarehouseOpen) {
      return toast.error(t("dispatchRouteLoad.warehouseUnverified"));
    }
    if (!vehicleCustodyReady || completedVehicleLoadRef.current !== vehicleLoadSelectionContext || pendingStockReview) {
      return toast.info(t(pendingStockReview ? "dispatchRouteLoad.reviewRefreshedStock" : "dispatchRouteLoad.custodyRequired"));
    }

    const targetShops = shops.filter(s => s.zoneId === selectedZoneId && !s.archived);
    if (targetShops.length === 0) {
      return toast.error(t("dispatchRouteLoad.noShops"));
    }
    if (Object.values(routeLoadTargets).every((q) => q === "0") &&
        Object.values(routeLoadCurrent).every((q) => q === "0")) return toast.error(t("dispatchRouteLoad.emptyLoad"));

    let inventoryBase: Record<string, Quantity>;
    try {
      if (Object.keys(routeLoadTargets).some((id) => !routeLoadUnits[id])) {
        throw new Error("DISPATCH_UOM_METADATA_MISSING");
      }
      inventoryBase = buildRouteLoadBaseTargets(routeLoadTargets, routeLoadUnits);
    } catch {
      toast.error(t("dispatchRouteLoad.invalid"));
      return;
    }

    // Fresh authorized read IMMEDIATELY before the immutable D07 intent.
    // If a publication, permission or audit lock changed after the displayed
    // preview, abort before persisting/generating ANY launch UUID.
    const livePreflight = await commercialPreflight.verifyBeforeLaunch();
    if (!admitted() || !inLaunchTab()) return;
    if (!livePreflight?.ready) {
      const firstFailure = livePreflight
        ? PREFLIGHT_AREAS.find(area => !livePreflight.checks[area].ready)
        : null;
      toast.error(firstFailure
        ? preflightReason(i18n.language, livePreflight.checks[firstFailure].code).text
        : preflightCopy(i18n.language, "unavailable"));
      return;
    }

    // Confirm the authoritative conversion again immediately before creating
    // an immutable D07 launch intent. Signed BASE stays canonical; UOM only
    // governs what the operator MEANT by the two display inputs.
    const launchSelection = [
      selectedSourceWarehouseId, selectedVehicleId, selectedZoneId, selectedDriverId,
    ].join(":");
    const stillSelected = () => inLaunchTab() && launchSelection === [
      choicesRef.current.sourceWarehouse, choicesRef.current.vehicle,
      choicesRef.current.launchZone, choicesRef.current.driver,
    ].join(":");
    if (!stillSelected()) return;
    try {
      const relevantIds = [...new Set([
        ...Object.keys(routeLoadCurrent), ...Object.keys(routeLoadTargets),
      ])];
      for (let offset = 0; offset < relevantIds.length; offset += 100) {
        const chunk = relevantIds.slice(offset, offset + 100);
        const params = new URLSearchParams({ vehicle_id: selectedVehicleId });
        for (const id of chunk) params.append("product_ids", id);
        const latest = parseRouteLoadUomWindow(await authenticatedFetch(
          `/dispatch/route-load/uom?${params.toString()}`, { cache: "no-store" },
        ));
        if (!admitted() || !stillSelected()) return;
        const changed = chunk.filter(id =>
          !latest[id] || !routeLoadUnits[id] ||
          routeLoadUomIdentity(latest[id]) !== routeLoadUomIdentity(routeLoadUnits[id]));
        if (changed.length) {
          // A confirmed conversion change invalidates the saved interpretation.
          clearRouteLoadDraft(actorScope, selectedSourceWarehouseId,
            selectedVehicleId, selectedZoneId, selectedDriverId);
          setRouteLoadTargets(previous => Object.fromEntries(Object.entries(previous).map(
            ([id, value]) => [id, changed.includes(id) ? INVALID_ROUTE_LOAD_TARGET : value],
          )));
          setRouteLoadUnits(previous => ({ ...previous, ...latest }));
          toast.error(t("dispatchRouteLoad.conversionChanged"));
          return;
        }
      }
    } catch (error) {
      if (admitted() && stillSelected()) {
        toast.error(apiErrorMessage(error, t("dispatchRouteLoad.invalid")));
      }
      return;
    }
    if (!admitted() || !stillSelected() ||
        completedVehicleLoadRef.current !== vehicleLoadSelectionContext) return;
    // The complete vehicle read lists positive balances only. Keep every
    // observed balance, including products being unloaded from the vehicle.
    const expectedInventoryBase = { ...routeLoadCurrent };
    for (const id of Object.keys(inventoryBase)) expectedInventoryBase[id] ??= "0";
    try {
      const intent = routeLaunchIntent({
        zone_id: selectedZoneId,
        driver_id: selectedDriverId,
        vehicle_id: selectedVehicleId,
        source_location_id: selectedSourceWarehouseId,
        inventory_base: inventoryBase,
        expected_inventory_base: expectedInventoryBase,
      });
      const outcome = await routeLaunch.launch(intent);
      if (!admitted()) return;
      if (outcome.kind === "rejected" && outcome.rejection.code === "DISPATCH_VEHICLE_LOAD_CHANGED" &&
          stillSelected() && completedVehicleLoadRef.current === vehicleLoadSelectionContext) {
        completedVehicleLoadRef.current = null;
      }
      if (outcome.kind === "unknown" || outcome.kind === "conflict" ||
          outcome.kind === "blocked" || outcome.kind === "busy") {
        toast.info(routeLaunchOutcomeMessage(i18n.language, outcome));
        // A real 409/422 after the advisory can indicate a publication or
        // physical change; refresh the displayed authoritative reason only.
        // D07 original UUID and immutable retry body remain untouched.
        if (outcome.kind === "conflict" || outcome.kind === "blocked") commercialPreflight.refresh();
      }
      // Only the verified original receipt effect may show success, clear
      // D10 drafts or alter route rows. UNKNOWN never fabricates a success.
    } catch (err: unknown) {
      if (admitted()) toast.error(apiErrorMessage(err, t("dispatchRouteLoad.launchFailed")));
    }
  };

  const verifyRouteLaunchOriginal = async (action: "verify" | "retry" | "cancel") => {
    const admitted = captureUiRead();
    const outcome = action === "cancel" ? await routeLaunch.cancelOriginal()
      : action === "retry" ? await routeLaunch.retryOriginal() : await routeLaunch.recover();
    if (!admitted()) return;
    if (outcome.kind === "unknown" || outcome.kind === "blocked" ||
        outcome.kind === "busy" || outcome.kind === "conflict") {
      toast.info(routeLaunchOutcomeMessage(i18n.language, outcome));
    }
  };

  const handleConfirmRouteAction = async () => {
    const admitted = captureUiRead();
    if (!activeRoute || activeRoute.can_execute !== true ||
        !vehicles.some(v => v.id === selectedVehicleId && v.can_execute === true)) return;
    // The legacy status endpoint cannot change any M02 assignment revision.
    // Versioned routes must use the signed lifecycle command exclusively.
    if (activeRoute.assignmentContextRevision !== 1 || activeRoute.currentPeriodId != null) {
      toast.error("يتطلب هذا الخط إجراءً موثقًا من إدارة تشغيل الخط.");
      return;
    }
    if (activeRoute.sessionEnded) {
      toast.error("لا يمكن إعادة تشغيل هذا المسار من هنا بعد انتهاء WorkSession.");
      return;
    }
    if (!selectedVehicleId) {
      toast.error("⚠️ اختر السيارة.");
      return;
    }
    // Route status does not depend on a stock snapshot.
    const newDriverId =
      routeModalType === "transfer" ? transferDriverId : activeRoute.driverId;

    if (
      routeModalType === "transfer" &&
      (!newDriverId || newDriverId === activeRoute.driverId)
    ) {
      toast.error("⚠️ اختر مندوباً آخر للتحويل.");
      return;
    }
    if (
      activeRoute.sessionBound &&
      (newDriverId !== activeRoute.driverId ||
        selectedVehicleId !== activeRoute.vehicleId)
    ) {
      toast.error("لا يمكن تغيير المندوب أو السيارة بعد ربط WorkSession.");
      return;
    }

    try {
      await authenticatedFetch(`/dispatch/route/${activeRoute.id}/status`, {
        method: "PUT",
        body: JSON.stringify(buildRouteStatusOnlyPayload("active", newDriverId, selectedVehicleId))
      });

      if (!admitted()) return;
      const freshRoutes = await authenticatedFetch("/dispatch/active_routes");
      if (!admitted()) return;
      setPendingRoutes(Array.isArray(freshRoutes) ? freshRoutes : []);

      toast.success("تم تفعيل خط السير بنجاح");
      setIsRouteModalOpen(false);
    } catch (err: unknown) {
      if (admitted()) toast.error(getErrorMessage(err));
    }
  };

  const zoneCopy = (key: Parameters<typeof zoneText>[1], values?: Record<string, string | number>) =>
    zoneText(i18n.language, key, values);

  // Save outcome may be lost after the server committed. Read-only verification
  // uses both the original Zone identity and the pre-command zone-ID snapshot.
  const verifyZoneSave = async () => {
    const evidence = zoneSaveEvidenceRef.current;
    if (!evidence || zoneSaveFlightRef.current) return;
    const admitted = captureUiRead();
    zoneSaveFlightRef.current = true;
    setZoneSaveBusy(true);
    try {
      const fresh = await authenticatedFetch("/dispatch/init") as DispatchInitPayload;
      if (!admitted()) return;
      const rows = Array.isArray(fresh.zones) ? fresh.zones : [];
      const exact = verifiedZoneSave(rows,evidence);
      if (!exact) {
        setZoneSaveUncertain(true);
        toast.error(zoneCopy("zoneStillUnknown"));
        return;
      }
      setZones(sortZones(rows));
      setZoneSaveUncertain(false);
      setIsZoneModalOpen(false);
      setEditingZoneId(null);
      setZoneFormName("");
      zoneSaveEvidenceRef.current = null;
      toast.success(zoneCopy("zoneSaved", {name: evidence.name}));
      if (!evidence.editingId) {
        setSelectedZoneIdForZones(exact.id);
        setSchedulingType("local");
        setSchedulingForm({frequency: "7",startDate: ""});
        setCustomDays(14);
        setIsSchedulingModalOpen(true);
        setScheduleFeedback(null);
      }
    } catch {
      if (admitted()) {
        setZoneSaveUncertain(true);
        toast.error(zoneCopy("zoneStillUnknown"));
      }
    } finally {
      zoneSaveFlightRef.current = false;
      if (admitted()) setZoneSaveBusy(false);
    }
  };

  const handleSaveZone = async () => {
    if (!grants.zoneManage || zoneSaveFlightRef.current || zoneSaveUncertain) return;
    const name = zoneFormName.trim();
    if (name.length < 2 || name.length > 100) {
      toast.error(zoneCopy("zoneInvalidName"));
      return;
    }
    const admitted = captureUiRead();
    const original = {
      name, editingId: editingZoneId, initialIds: zones.map(z => z.id),
      responseId: null as string | null,
    };
    zoneSaveEvidenceRef.current = original;
    zoneSaveFlightRef.current = true;
    setZoneSaveBusy(true);
    let shouldVerify = false;
    try {
      if (editingZoneId) {
        await authenticatedFetch("/dispatch/zones/" + editingZoneId, {
          method: "PUT", body: JSON.stringify({name}),
        });
      } else {
        const raw = await authenticatedFetch("/dispatch/zones", {
          method: "POST",body: JSON.stringify({name}),
        });
        const value = (raw !== null && typeof raw === "object" ? raw : {}) as {zone_id?:unknown};
        if ((typeof value.zone_id !== "string" && typeof value.zone_id !== "number") ||
            !String(value.zone_id)) {
          throw new Error("Unverified zone creation response");
        }
        original.responseId = String(value.zone_id);
      }
      shouldVerify = true;
    } catch (error: unknown) {
      if (admitted()) {
        const failure = zoneSaveFailureKind(error);
        if (failure === "duplicate") {
          zoneSaveEvidenceRef.current = null;
          toast.error(zoneCopy("zoneDuplicate"));
        } else if (failure === "uncertain") {
          setZoneSaveUncertain(true);
          toast.error(zoneCopy("zoneSaveUnknown"));
        } else {
          zoneSaveEvidenceRef.current = null;
          toast.error(zoneCopy("zoneSaveRejected", {reason: apiErrorMessage(error,zoneCopy("permissionDenied"))}));
        }
      }
    } finally {
      zoneSaveFlightRef.current = false;
      if (admitted()) setZoneSaveBusy(false);
    }
    if (shouldVerify && admitted()) await verifyZoneSave();
  };

  const handleUpdateScheduling = async (action: "update" | "clear" = "update") => {
    if (!grants.zoneManage || scheduleFlightRef.current) return;
    const targetIds = schedulingType === "bulk" ? selectedBulkZoneIds.slice() :
      [selectedZoneIdForZones].filter(Boolean);
    if (!targetIds.length) return toast.error(zoneCopy("scheduleNeedZones"));
    if (action === "update" && !schedulingForm.startDate)
      return toast.error(zoneCopy("scheduleNeedDate"));
    const days = daysFromFrequency(schedulingForm.frequency,customDays);
    if (action === "update" && days === null)
      return toast.error(zoneCopy("scheduleNeedDays"));
    const admitted = captureUiRead();
    scheduleFlightRef.current = true;
    setScheduleBusy(true);
    setScheduleFeedback(null);
    try {
      const desired = scheduleCommand(action,days,schedulingForm.startDate);
      const results = await Promise.allSettled(targetIds.map(id=>
        authenticatedFetch("/dispatch/zones/" + id,{
          method:"PUT",body:JSON.stringify(desired),
        })
      ));
      if (!admitted()) return;
      let freshRows: Zone[] | null = null;
      try {
        const fresh=await authenticatedFetch("/dispatch/init") as DispatchInitPayload;
        if (!admitted()) return;
        freshRows=Array.isArray(fresh.zones)?fresh.zones:[];
        setZones(sortZones(freshRows));
      } catch { /* retain original zone rows; do not invent verification */ }
      const verifiedIds=targetIds.filter((id,index)=>{
        if (results[index].status!=="fulfilled") return false;
        if (!freshRows) return false;
        const actual=freshRows.find(z=>z.id===id);
        return verifiedSchedule(actual,action,days,schedulingForm.startDate);
      });
      const failedIds=targetIds.filter(id=>!verifiedIds.includes(id));
      const names=(ids:string[])=>ids.map(id=>zones.find(z=>z.id===id)?.name||id).join("، ");
      const successNames=names(verifiedIds),failedNames=names(failedIds);
      if (verifiedIds.length) toast.success(zoneCopy(action==="clear"?"scheduleCleared":"scheduleSaved",{zones:successNames}));
      if (failedIds.length) {
        const message=zoneCopy(verifiedIds.length?"schedulePartial":"scheduleFailed",{
          success:successNames,failed:failedNames,zones:failedNames,
        });
        setScheduleFeedback(message);
        toast.error(message);
        if (schedulingType==="bulk") setSelectedBulkZoneIds(failedIds);
        return;
      }
      setIsSchedulingModalOpen(false);
      setBulkZoneSearch("");
      setSelectedBulkZoneIds([]);
    } catch (error:unknown) {
      if (admitted()){
        const message=zoneCopy("scheduleError",{reason:apiErrorMessage(error,zoneCopy("scheduleFailed",{zones:targetIds.join(", ")}))});
        setScheduleFeedback(message);
        toast.error(message);
      }
    } finally {
      scheduleFlightRef.current=false;
      if (admitted()) setScheduleBusy(false);
    }
  };

  const {
    save: handleSaveShop, verify: verifyShopSave,
    confirmDuplicate: confirmDuplicateShop, duplicate: duplicateWarning,
    clearDuplicate: clearDuplicateWarning, finance: shopFinance,
    financeLoading: shopFinanceLoading, feedback: shopFormFeedback,
    needsVerification: shopNeedsVerification, restoring: shopCreateRestoring,
    recoveryUnreadable: shopCreateUnreadable, leaveUncertain: leaveUncertainShopCreate,
    needsManualReconciliation: shopCreateNeedsReview,
    needsEditReview: shopEditNeedsReview,
    localTrackingId: shopCreateTrackingId, serverReference: shopCreateServerRef,
  } = useShopFormCommit({
    open: isShopModalOpen && grants.zoneManage && accessState === "ready" &&
      dispatchReadState === "ready", editId: editingShopId, form: shopForm,
    language: i18n.language, session: session!, canViewFinances: canReadShopFinances,
    busy: isSaving, setBusy: setIsSaving, fetch: authenticatedFetch,
    onVerified: (rows, isCreate, zoneId) => {
      if (!isDashboardSessionCurrent(session!) || accessState !== "ready" ||
          dispatchReadState !== "ready" || !grants.zoneManage) return;
      const authorized = normalizeShops(rows);
      setShops(previous => canOpenShopForm(hasUnsavedChanges, needsReconciliation)
        ? authorized : preserveUnsavedShopOrder(previous, authorized));
      if (isCreate) setZones(prev => sortZones(prev.map(z => z.id === zoneId
        ? { ...z, shopsCount: (z.shopsCount || 0) + 1 } : z)));
      // Zone totals and names are server-owned; refreshed independently.
      const admitted = captureUiRead();
      void authenticatedFetch("/dispatch/init", { cache: "no-store" })
        .then(value => {
          if (!admitted()) return;
          const fresh = value as DispatchInitPayload;
          if (Array.isArray(fresh.zones)) setZones(sortZones(fresh.zones));
        }).catch(() => { /* A verified Shop edit remains saved. */ });
    },
    onClose: () => setIsShopModalOpen(false),
    onRestoreForm: restored => setShopForm(restored),
  });

  const activeShops = useMemo(() => shops.filter(s => !s.archived), [shops]);
  const archivedShops = useMemo(() => shops.filter(s => s.archived), [shops]);
  const shopsInSelectedZone = useMemo(() => {
    let list = activeShops;
    if (shopSearchQuery.trim()) { const q = shopSearchQuery.toLowerCase(); list = list.filter(s => s.name.toLowerCase().includes(q) || s.owner.toLowerCase().includes(q) || s.phone.includes(q) || (zones.find(z => z.id === s.zoneId)?.name || "").toLowerCase().includes(q)); }
    else list = list.filter(s => s.zoneId === selectedZoneIdForZones);
    return list.sort(compareShopSequence);
  }, [activeShops, shopSearchQuery, selectedZoneIdForZones, zones]);

  const zoneSelection = useMemo(() => zoneShopSelection(
    shopsInSelectedZone,selectedShopIds,selectedZoneIdForZones,
  ),[shopsInSelectedZone,selectedShopIds,selectedZoneIdForZones]);

  const filteredRecycleBin = useMemo(() => {
    const q = recycleSearchQuery.toLowerCase(); return archivedShops.filter(s => s.name.toLowerCase().includes(q) || s.owner.toLowerCase().includes(q) || s.phone.includes(q) || (zones.find(z => z.id === s.zoneId)?.name || "").toLowerCase().includes(q));
  }, [archivedShops, recycleSearchQuery, zones]);

  const filteredZoneRecycleBin = useMemo(() => {
    const q = zoneRecycleSearchQuery.toLowerCase();
    return archivedZones.filter(z => z.name.toLowerCase().includes(q));
  }, [archivedZones, zoneRecycleSearchQuery]);

  const refreshShortages = useCallback(async () => {
    const snapshot = captureDashboardSession();
    const admitted = captureUiRead();
    const data = await authenticatedFetch("/dispatch/shortages", { cache: "no-store" });
    if (!isDashboardSessionCurrent(snapshot) || !grants.shortages || !admitted()) return;
    setShortages(Array.isArray(data) ? data : []);
  }, [authenticatedFetch, grants.shortages]);

  // The immutable original command, cross-tab locking and exact-key
  // recovery live outside DispatchBoard; only canonical readback updates UI.
  const shortageGroup = useShortageGroupCommit({
    session: session!,
    authorized: grants.shortages && grants.shortageCancel && accessState === "ready",
    language: i18n.language,
    fetch: authenticatedFetch,
    onVerified: rows => {
      if (accessState !== "ready" || !grants.shortages || !isDashboardSessionCurrent(session!)) return;
      setShortages(rows);
      setEditingShortageIds([]);
      setShortageDraft([]);
    },
    // A second tab may have completed the immutable request. Refresh only:
    // no success toast or inferred local idempotency result in this tab.
    onRefreshed: rows => {
      if (accessState !== "ready" || !grants.shortages || !isDashboardSessionCurrent(session!)) return;
      setShortages(rows);
      setEditingShortageIds([]);
      setShortageDraft([]);
    },
    onReconciled: rows => {
      if (accessState !== "ready" || !grants.shortages || !isDashboardSessionCurrent(session!)) return;
      setShortages(rows);
      setEditingShortageIds([]);
      setShortageDraft([]);
    },
    onRestored: command => {
      if (command.action === "edit") {
        const first = command.items[0];
        setEditingShortageIds(command.shortageIds.map(String));
        // Group recovery's historical rows have no signed UOM snapshot.
        setShortageDraft(command.draft.map(row => ({...row, baseUomCode: null})));
        if (first) {
          setShortageZoneId(String(first.zoneId));
          setShortageShopId(String(first.shopId));
          setShortageDriverId(first.driverId ? String(first.driverId) : "");
        }
      }
      // A lost successful DELETE has no remaining selected rows to click.
      // Reentry must expose the exact original recovery action.
      setIsShortageModalOpen(true);
    },
  });

  // Phase B opt-in POST owns its own immutable UUID. Grouped PUT retains its
  // historical, independent durable envelope and remains wire-compatible.
  const shortageCommand = useShortageCommandCommit({
    session: session!,
    actorScope,
    authorized: Boolean(actorScope && accessState === "ready" &&
      dispatchReadState === "ready" && grants.shortages && grants.shortageCreate &&
      grants.routes && readParts.init && readParts.shops &&
      isDashboardSessionCurrent(session!)),
    fetch: authenticatedFetch,
    canRestore: pending => {
      const c = pending.command;
      return zones.some(z => z.id === String(c.zone_id)) &&
        shops.some(shop => shop.id === String(c.shop_id) &&
          shop.zoneId === String(c.zone_id) && !shop.archived) &&
        (c.requested_driver_id === null || drivers.some(
          driver => driver.id === String(c.requested_driver_id)));
    },
    onRestored: pending => {
      const original = pending.command;
      setShortageZoneId(String(original.zone_id));
      setShortageShopId(String(original.shop_id));
      setShortageDriverId(original.requested_driver_id == null ? "" :
        String(original.requested_driver_id));
      setShortageDraft(pending.presentation);
      setEditingShortageIds([]);
      setIsShortageModalOpen(true);
    },
    onCommitted: () => {
      // This is authorized only by the exact immutable server receipt; a
      // fresh GET alone must never close an ambiguous POST.
      clearShortageDraft(actorScope);
      setShortageDraft([]);
      setEditingShortageIds([]);
      toast.success(dispatchUiText(i18n.language, "shortageCommandCommitted"));
      void refreshShortages().catch(() => undefined);
    },
  });

  // Promotion has its own immutable command. Only current authorized active
  // routes are offered; the Backend rechecks the exact vehicle/shop grants.
  const urgentAuthorized = Boolean(actorScope && accessState === "ready" && dispatchReadState === "ready" &&
    grants.shortages && grants.shortageCreate && grants.launch && onDispatchRoute && !dispatchDeniedRef.current);
  const urgentReadReady = urgentAuthorized && readParts.init && readParts.shops && readParts.routes && readParts.shortages &&
    !reentryPending && !reentryReadPending && !inventoryAccess.isFetching;
  // Routes are intentionally not a primary read on Zones/Launch. Read them
  // only on the actual shortage-modal admission, never delay tab first paint.
  useEffect(() => {
    if (!isShortageModalOpen || !urgentAuthorized || readParts.routes) return;
    const controller = new AbortController();
    const admitted = captureUiRead();
    void authenticatedFetch("/dispatch/active_routes", {signal:controller.signal,cache:"no-store"})
      .then(raw => {
        if (controller.signal.aborted || !admitted() || !Array.isArray(raw)) return;
        setPendingRoutes(raw);
        setReadParts(parts => ({...parts,routes:true}));
      }).catch(() => undefined);
    return () => controller.abort();
  }, [isShortageModalOpen,urgentAuthorized,readParts.routes,authenticatedFetch]);
  const urgentDrivers = useMemo(() => eligibleUrgentDrivers(pendingRoutes, drivers), [pendingRoutes, drivers]);
  const shortageUrgent = useUrgentPromotion({
    session: session!, scope: actorScope, authorized: urgentAuthorized,
    ready: Boolean(urgentReadReady && !shortageGroup.hasUnresolved && !shortageGroup.isBusy &&
      !shortageGroup.blocked && !shortageCommand.hasUnresolved && !shortageCommand.busy && !editingShortageIds.length),
    fetch: authenticatedFetch, rows: shortages, drivers: urgentDrivers,
    canSee: row => zones.some(z => z.id === row.zoneId) &&
      shops.some(s => s.id === row.shopId && s.zoneId === row.zoneId && !s.archived),
    canRecover: original => zones.some(z => z.id === String(original.zoneId)) &&
      shops.some(s => s.id === String(original.shopId) && s.zoneId === String(original.zoneId) && !s.archived) &&
      urgentDrivers.some(d => d.id === String(original.body.driver_id)),
    onRestore: () => setIsShortageModalOpen(true),
    refresh: async () => {
      const admitted = captureUiRead();
      const snapshot = captureDashboardSession();
      const rows: unknown = await authenticatedFetch("/dispatch/shortages", {cache:"no-store"});
      if (!admitted() || !isDashboardSessionCurrent(snapshot) || !Array.isArray(rows)) {
        throw Error("SHORTAGE_URGENT_REFRESH_UNVERIFIED");
      }
      setShortages(rows);
    },
  });

  const handleAddShortage = async () => {
    const admitted = captureUiRead();
    if (!shortageZoneId || !shortageShopId || shortageDraft.length === 0) {
      return toast.error("⚠️ يرجى إكمال بيانات الطلب");
    }
    if (
      shortageDraft.some(
        (item) =>
          !item.productId ||
          !Number.isInteger(Number(item.productId)) ||
          Number(item.productId) <= 0 ||
          !Number.isInteger(Number(item.quantity)) ||
          Number(item.quantity) <= 0
      )
    ) {
      return toast.error("⚠️ يوجد منتج أو كمية غير صالحة في الطلب.");
    }

    const newShortages = shortageDraft.map((item) => ({
      zoneId: Number(shortageZoneId),
      shopId: Number(shortageShopId),
      driverId: shortageDriverId ? Number(shortageDriverId) : null,
      productId: Number(item.productId),
      quantity: Number(item.quantity),
    }));

    if (shortageUrgent.unresolved || shortageMutationInFlightRef.current || shortageGroup.isBusy ||
      shortageGroup.hasUnresolved || shortageGroup.blocked || shortageCommand.hasUnresolved ||
      shortageCommand.busy) {
      toast.info(dispatchUiText(i18n.language, "shortageCommandUnknown"));
      return;
    }

    try {
      let saved = false;
      if (editingShortageIds.length > 0) {
        saved = await shortageGroup.save(
          editingShortageIds, newShortages,
          // The durable #849 retry draft keeps its original three fields.
          // Base-UOM metadata stays in the UI-only draft, never in a command.
          shortageDraft.map(({productId, productName, quantity}) => ({
            productId, productName, quantity,
          })),
        );
      } else {
        // The hook writes and verifies the immutable actor-scoped command
        // BEFORE network I/O. A lost response remains UNKNOWN, retrying its
        // original UUID only. No bare-array POST or fresh-GET success inference.
        saved = await shortageCommand.save(
          shortageZoneId, shortageShopId, shortageDriverId, shortageDraft,
        );
      }

      if (!saved || !admitted()) return;
      if (editingShortageIds.length > 0) {
        clearShortageDraft(actorScope);
        setEditingShortageIds([]);
        setShortageDraft([]);
      }
      // For POST the confirmed-receipt callback alone clears and announces.
      // Existing grouped PUT handles its own success toast.
    } catch (err: unknown) {
      if (admitted()) toast.error(getErrorMessage(err));
      shortageMutationInFlightRef.current = false;
    }
  };

  // One click on an authorized SHORTAGE search result adds one base-unit item.
  // This is only a draft mutation: canonical product/tenant/visit authority stays on POST.
  const handleAddProductToDraft = (
    productId: string, productName: string, baseUomCode?: string | null,
  ) => {
    if (!/^[1-9]\d*$/.test(productId) || !Number.isSafeInteger(Number(productId)) ||
      !productName || productName.length > 300) return;
    if (shortageUrgent.unresolved || shortageMutationInFlightRef.current || shortageGroup.isBusy ||
      shortageGroup.hasUnresolved || shortageGroup.blocked ||
      shortageCommand.hasUnresolved || shortageCommand.busy) return;
    if (shortageDraft.length >= 80 && !shortageDraft.some(row => row.productId === productId)) {
      toast.error(dispatchUiText(i18n.language, "shortageQuickLimit"));
      return;
    }
    setShortageDraft(previous => {
      const existing = previous.findIndex(row => row.productId === productId);
      if (existing !== -1) return previous.map((row, i) => i === existing &&
        row.quantity < Number.MAX_SAFE_INTEGER ? { ...row, quantity: row.quantity + 1 } : row);
      if (previous.length >= 80) return previous;
      return [...previous, { productId, productName, quantity: 1,
        baseUomCode: baseUomCode ?? null }];
    });
  };

  const handleEditShortageGroup = (
    shopId: string,
    driverId?: string
  ) => {
    const shopShortages = shortages.filter(
      (item) =>
        item.shopId === shopId &&
        (item.driverId || "") === (driverId || "")
    );
    if (shopShortages.length === 0) return;
    if (shortageUrgent.unresolved || shortageGroup.hasUnresolved || shortageGroup.isBusy || shortageGroup.blocked ||
        shortageCommand.hasUnresolved || shortageCommand.busy) {
      toast.info(groupText(i18n.language, "different"));
      return;
    }

    const first = shopShortages[0];
    const identityKeys = new Set(
      shopShortages.map(
        (item) =>
          `${item.zoneId}:${item.shopId}:${item.driverId || ""}`
      )
    );
    if (identityKeys.size !== 1) {
      toast.error("مجموعة النواقص غير متسقة ولا يمكن تعديلها بأمان.");
      return;
    }

    setShortageZoneId(first.zoneId);
    setShortageShopId(first.shopId);
    setShortageDriverId(first.driverId || "");

    setShortageDraft(
      shopShortages.map((item) => ({
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        // No UOM snapshot in historical persisted shortage records.
        baseUomCode: null,
      }))
    );

    setEditingShortageIds(shopShortages.map((item) => item.id));
    toast.info("تم تحميل الطلب للتعديل — الهوية ثابتة ويمكن تعديل المنتجات والكميات.");
  };

  const handleDeleteShortageGroup = (ids: string[]) => {
    if (shortageUrgent.unresolved || shortageGroup.hasUnresolved || shortageGroup.isBusy || shortageGroup.blocked) {
      toast.info(groupText(i18n.language, "different"));
      return;
    }
    setConfirmDialog({
      isOpen: true,
      title: "حذف طلبات المحل",
      message: `هل أنت متأكد من حذف المجموعة كاملة (${ids.length} منتجات)؟`,
      onConfirm: async () => {
        try {
          await shortageGroup.save(ids, []);
          // The recovery hook alone announces an authorized verified deletion.
        } finally {
          setConfirmDialog((dialog) => ({ ...dialog, isOpen: false }));
        }
      },
    });
  };

  const handleCloseShortageModal = () => {
    setIsShortageModalOpen(false);
    if (shortageGroup.hasUnresolved || shortageCommand.hasUnresolved || shortageCommand.busy) return;
    clearShortageDraft(actorScope); // retain visible draft until recovery
    setShortageDraft([]);
    setShortageZoneId("");
    setShortageShopId("");
    setShortageDriverId("");
    setEditingShortageIds([]);
  };

  // This same-session signed READ state survives a hidden Dashboard route.
  // The actual route's user commands are gated separately below.
  const dispatchAdmitted = navigationVerified &&
    accessState === "ready" && dispatchReadState === "ready";
  const visiblePermissionTabs = accessState === "ready"
    ? (["routes", "launch", "zones"] as const).filter(tab => tabAllowed(tab)) : [];
  const display = accessState !== "ready" ? accessState : dispatchReadState;
  // Keep canonical selected-tab geometry mounted; admission alone controls
  // protected data, current commands and server-backed selections.
  const tabDataReady = activeTab === "routes" ? readParts.routes :
    activeTab === "launch" ? readParts.init : readParts.init && readParts.shops;
  const tabReady = dispatchAdmitted && tabAllowed(activeTab) && tabDataReady;
  // Same-actor cached READ remains visible while genuine access renews.
  // Interactions, however, stay inert until current capability answers return.
  const commandsAdmitted = onDispatchRoute && !returningToDispatch && tabReady &&
    !reentryPending && !reentryReadPending &&
    !inventoryAccess.isFetching && !sourceAccess.isFetching;
  // UI permission is not authority: C02 independently requires vehicle.manage,
  // exact tenant/location and current signed stock revision on every command.
  const launchOptions = tabReady && !sourceAccess.isError && commercialPreflight.status !== "denied"
    ? launchAvailability.presentation : null;
  const launchOptionsPending = !launchAvailability.error &&
    display !== "denied" && display !== "error" && !sourceAccess.isError &&
    commercialPreflight.status !== "denied";
  const checkingLaunch = !launchAvailability.error && !sourceAccess.isError &&
    commercialPreflight.status !== "denied" && Boolean(
      (!launchOptions && launchOptionsPending) || selectedZoneId && selectedDriverId && selectedVehicleId &&
      selectedSourceWarehouseId && (!commandsAdmitted || !launchAvailability.fresh ||
        !launchShopsReady || commercialPreflight.status === "loading" || routeLaunch.restoring)
    );
  const rejection = tabReady && selectedRejection &&
    !(selectedRejection.rejection.code === "DISPATCH_VEHICLE_LOAD_CHANGED" &&
      currentStockReview?.phase === "accepted" && currentStockReview.requestId === selectedRejection.requestId) &&
    (!selectedRejection.rejection.productId ||
      (selectedRejection.intent.inventory_base[selectedRejection.rejection.productId] ?? "0") ===
        (routeLoadTargets[selectedRejection.rejection.productId] ?? "0"))
    ? selectedRejection.rejection : null;
  const routeRejectionMessage = rejection ? (() => {
    const reasonKeys: Record<string, string> = {
      DISPATCH_LOAD_INSUFFICIENT: "stockInsufficient",
      DISPATCH_LOAD_RESERVED: "stockReserved",
      DISPATCH_LOAD_STOCKTAKE: "stocktake",
      DISPATCH_LOAD_INELIGIBLE_BATCH: "ineligibleBatch",
      DISPATCH_LOAD_VEHICLE_RESERVED: "vehicleReserved",
      DISPATCH_VEHICLE_LOAD_CHANGED: "vehicleStockChanged",
      DISPATCH_ROUTE_LAUNCH_CANCELLED: "cancelled",
      ...routeResourceRejectionCopy,
    };
    const reason = reasonKeys[rejection.code]
      ? t(`dispatchRouteLoad.${reasonKeys[rejection.code]}`)
      : apiErrorMessage({ status: 409, code: rejection.code }, t("dispatchRouteLoad.rejected"));
    const amount = rejection.quantities;
    const locale = i18n.resolvedLanguage || i18n.language;
    return [
      rejection.product, rejection.location && t("dispatchRouteLoad.location", { name: rejection.location }),
      reason, amount && t("dispatchRouteLoad.quantityEvidence", {
        required: formatRouteLoadQuantity(amount.required, amount.unit, locale),
        available: formatRouteLoadQuantity(amount.available, amount.unit, locale),
        missing: formatRouteLoadQuantity(amount.missing, amount.unit, locale),
      }),
    ].filter(Boolean).join(" · ");
  })() : null;
  const custodyRecoveryAuthorized = Boolean(commandsAdmitted && grants.launch &&
    actorScope && (isCompanyOwner || discoveryAccess?.permissions.includes("vehicle.manage")) &&
    isDashboardSessionCurrent(session!));
  // Zones are safe to paint after their own signed /init, even when the
  // separate signed /shops GET is still pending.
  const zoneListReady = onDispatchRoute && navigationVerified &&
    accessState === "ready" && grants.zones && readParts.init;
  const realWorkspaceRef = useRef<HTMLDivElement | null>(null);
  // React's installed DOM typings predate the inert JSX prop. Set the native
  // inert attribute in layout commit, before any restricted panel can paint.
  useLayoutEffect(() => {
    const node = realWorkspaceRef.current;
    if (!node) return;
    if (commandsAdmitted) node.removeAttribute("inert");
    else node.setAttribute("inert", "");
  }, [commandsAdmitted, activeTab]);
  const workspaceStatus = !tabReady ? (display === "ready" ? "denied" : display) : null;
  // The same real PendingRoutesTable element drives the persistent parent
  // during and after signed read admission. The list DOM stays mounted from
  // first paint, even when the business JS chunk is held at the network.
  const currentLifecycleRoute = pendingRoutes.find(r => r.id === lifecycleRoute?.id) ?? lifecycleRoute;
  const lifecycleAuthorized = useCallback(
    () => Boolean(dispatchAdmitted && grants.routes && actorScope &&
      isDashboardSessionCurrent(session!)),
    [dispatchAdmitted, grants.routes, actorScope, session],
  );
  const openLifecycle = (route: PendingRoute, action: LifecycleAction) => {
    if (!lifecycleAuthorized() || route.can_execute !== true) return;
    setLifecycleRoute(route);
    setLifecycleAction(action);
    // WAITING current signed period must resume with identical live assets.
    // Never infer assignment from historic DispatchRoute.driverId/vehicleId.
    const samePausedRoute = action === "RESUME" && route.status === "waiting" &&
      route.currentPeriodId != null && route.currentDriverId != null &&
      route.currentVehicleId != null;
    setLifecycleDriverId(samePausedRoute ? String(route.currentDriverId) : "");
    setLifecycleVehicleId(samePausedRoute ? String(route.currentVehicleId) : "");
    setIsRouteModalOpen(false);
    setIsShowPostponedModalOpen(false);
    setIsLifecycleModalOpen(true);
  };

  const canonicalRoutesTable = (
                  <PendingRoutesTable
                    routes={tabReady ? pendingRoutes.filter(r => r.status !== "postponed" && (!archiveRouteFocus || r.id === archiveRouteFocus)) : []}
                    pending={!tabReady}
                    actionsPending={!commandsAdmitted}
                    onAdjustInventory={(route) => {
                      setInventoryRoute(route);
                      setIsInventoryModalOpen(true);
                    }}
                    onOpenRadar={(route) => {
                      setRadarFocusTransferId(null);
                      setRadarOpenCancel(false);
                      setRadarRoute(route);
                      setIsRadarModalOpen(true);
                    }}
                    onOpenRouteModal={(r, t) => {
                      if (r.assignmentContextRevision !== 1 || r.currentPeriodId != null) {
                        openLifecycle(r, r.status === "waiting" ? "RESUME" : "POSTPONE");
                        return;
                      }
                      setActiveRoute(r);
                      setRouteModalType(t);
                      setTransferDriverId(r.driverId);

                      setVehicleInventoryLoadedForContext(null);
                      setSelectedVehicleId(r.vehicleId);
                      setVehicleInventoryReloadKey((key) => key + 1);
                      setIsRouteModalOpen(true);
                    }}
                    onPostponeRoute={async id => {
                      const route = pendingRoutes.find(r => r.id === id);
                      if (!route) return;
                      // Frozen single-route V1 retains its own status transition;
                      // a versioned M02 period/reassignment NEVER uses this path.
                      if (route.assignmentContextRevision !== 1 || route.currentPeriodId != null) {
                        openLifecycle(route, "POSTPONE");
                        return;
                      }
                      const admitted = captureUiRead();
                      try {
                        await authenticatedFetch(`/dispatch/route/${id}/status`, {
                          method: "PUT", body: JSON.stringify({ status: "postponed" }),
                        });
                        if (!admitted()) return;
                        const fresh = await authenticatedFetch("/dispatch/active_routes", { cache: "no-store" });
                        if (admitted() && Array.isArray(fresh)) setPendingRoutes(fresh);
                      } catch (err: unknown) {
                        if (admitted()) toast.error(getErrorMessage(err));
                      }
                    }}
                    onCloseZone={route => {
                      if (route.assignmentContextRevision !== 1 || route.currentPeriodId != null) {
                        openLifecycle(route, "CLOSE");
                        return;
                      }
                      setConfirmDialog({
                        isOpen: true,
                        title: "تأكيد إغلاق خط السير",
                        message: "هل أنت متأكد من إغلاق خط السير؟ ستبقى عهدة السيارة كما هي.",
                        onConfirm: async () => {
                          const admitted = captureUiRead();
                          try {
                            await authenticatedFetch(`/dispatch/route/${route.id}/status`, {
                              method: "PUT", body: JSON.stringify({ status: "closed" }),
                            });
                            if (!admitted()) return;
                            setPendingRoutes(rows => rows.filter(r => r.id !== route.id));
                            fetchInitialData();
                            toast.success("تم إغلاق خط السير. عهدة السيارة لم تُصفّر.");
                          } catch (err: unknown) {
                            if (admitted()) toast.error(getErrorMessage(err));
                          } finally {
                            if (admitted()) setConfirmDialog(d => ({ ...d, isOpen: false }));
                          }
                        },
                      });
                    }}
                    onContinuePaused={route => {
                      if (route.status === "waiting" && route.assignmentContextRevision > 1 &&
                          route.currentPeriodId != null) openLifecycle(route, "RESUME");
                    }}
                    onForceWithdraw={route => {
                      if (route.assignmentContextRevision !== 1 || route.currentPeriodId != null) {
                        openLifecycle(route, "PAUSE");
                        return;
                      }
                      const isAlmostDone = route.shopsRemaining > 0 && route.shopsRemaining <= 5;
                      const message = isAlmostDone
                        ? `تنبيه: باقي ${route.shopsRemaining} محلات فقط! هل أنت متأكد من إيقاف خط السير مؤقتاً وإعادته للانتظار؟`
                        : "هل أنت متأكد من إيقاف المنطقة وإعادتها للانتظار؟";

                      setConfirmDialog({
                        isOpen: true,
                        title: "إيقاف المنطقة",
                        message: message,
                        onConfirm: async () => {
                          try {
                            await authenticatedFetch(`/dispatch/route/${route.id}/status`, {
                              method: "PUT",
                              body: JSON.stringify({ status: "waiting" })
                            });
                                                        fetchInitialData();
                            toast.success("تم تحويل خط السير إلى حالة الانتظار مع بقاء تعيين المندوب والسيارة.");
                          } catch (e: unknown) {
                            toast.error(getErrorMessage(e));
                          } finally {
                            setConfirmDialog(d => ({ ...d, isOpen: false }));
                          }
                        }
                      })
                    }}
                    driverShortagesMap={driverShortagesMap}
                  />
  );
  const canonicalRouteNotices = (
    <>
      {/* CS-WH-03: Warehouse audit lock warning banner */}
      {tabReady && archiveRouteFocus && <div role="status" className="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-3" dir={i18n.dir()}>
        {t("archiveOwners.routeFocus", { id: new Intl.NumberFormat(resolveI18nLocale(i18n)).format(Number(archiveRouteFocus)) })}
        <button type="button" onClick={() => setArchiveRouteFocus(null)} className="ms-3 rounded-lg border px-3 py-2 focus-visible:ring-2">{t("archiveOwners.showAll")}</button>
      </div>}
      {tabReady && sourceWarehouseAudit.state.kind === "locked" && (
        <div role="status" className="mx-0 mb-4 rounded-lg border-s-4 border-amber-500 bg-amber-50 p-4 shadow-sm"
          dir={i18n.dir()} data-testid="dispatch-real-warehouse-audit-lock">
          <p className="font-bold text-sm text-amber-900">
            {i18n.language.startsWith("ar")
              ? "المستودع مقفل حالياً — جرد مخزني قيد التنفيذ"
              : "Source warehouse locked — stocktake in progress"}
          </p>
          <p className="mt-1 text-sm text-amber-800">
            {i18n.language.startsWith("ar") ? "المستودع" : "Warehouse"}:{" "}
            <strong>{warehouses.find(w => w.id === selectedSourceWarehouseId)?.label ?? selectedSourceWarehouseId}</strong>
            {" · "}{i18n.language.startsWith("ar") ? "مرجع الجرد" : "Stocktake reference"}:{" "}
            <strong>{sourceWarehouseAudit.state.reference}</strong>
            {" · "}{i18n.language.startsWith("ar") ? "رقم الجلسة" : "Session"}:{" "}
            {sourceWarehouseAudit.state.sessionId}
            {" · "}{sourceWarehouseAudit.state.stocktakeStatus}
          </p>
          <p className="mt-1 text-xs text-amber-800">
            {i18n.language.startsWith("ar")
              ? "عمليات إطلاق الخطوط وتعديل الحمولات معلقة لهذا المستودع. افتح نفس جلسة الجرد وأكملها أو ألغها رسميًا؛ إلغاء جرد مستودع آخر لا يحرر هذا القفل."
              : "Route launch and load adjustments remain blocked for this warehouse. Complete or officially cancel this exact stocktake; cancelling a different warehouse's stocktake does not release this lock."}
          </p>
          <button type="button" onClick={() => routeNavigate("/inventory")}
            className="mt-2 rounded-lg border border-amber-500 px-3 py-1.5 text-xs font-bold text-amber-950 focus-visible:ring-2">
            {i18n.language.startsWith("ar") ? "فتح المستودع والجرد" : "Open warehouse stocktake"}
          </button>
        </div>
      )}
      {tabReady && selectedSourceWarehouseId && sourceWarehouseAudit.state.kind === "unverified" && (
        <div role="alert" className="mb-4 rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm text-slate-800"
          data-testid="dispatch-warehouse-status-unverified" dir={i18n.dir()}>
          {i18n.language.startsWith("ar")
            ? "تعذر التحقق من حالة مستودع المصدر. هذا لا يثبت وجود جرد نشط، ولا يسمح بإطلاق الخط قبل تحقق جديد."
            : "Source warehouse status could not be verified. This does not prove an active stocktake and route launch stays blocked."}
          <button type="button" onClick={sourceWarehouseAudit.retry}
            className="ms-3 rounded-lg border px-3 py-1.5 text-xs font-bold focus-visible:ring-2">
            {i18n.language.startsWith("ar") ? "إعادة التحقق" : "Retry verification"}
          </button>
        </div>
      )}

    </>
  );
  const canonicalAccessNotice = workspaceStatus && workspaceStatus !== "loading" ? (
    <DispatchAccessNotice state={workspaceStatus}
      onRetry={() => {
        dispatchDeniedRef.current = false;
        setDispatchReadState("loading");
        retryAccess();
      }} />
  ) : null;
  // Public Chrome belongs to the stable parent; data and commands stay fail-closed.
  useLayoutEffect(() => {
    chromeBridge?.publish({
      activeTab, admitted: onDispatchRoute && dispatchAdmitted &&
        !reentryPending && !reentryReadPending &&
        !inventoryAccess.isFetching && !sourceAccess.isFetching,
      readVisible: dispatchAdmitted, permissionKnown: accessState === "ready",
      allowedTabs: visiblePermissionTabs,
      canShortages: grants.shortages && readParts.shortages, canZoneManage: grants.zoneManage,
      hasShortages: dispatchAdmitted && shortages.length > 0,
    }, {
      onTabChange: handleTabChange,
      onShortages: () => {
        if (!dispatchAdmitted || !grants.shortages || !readParts.shortages) return;
        if (readParts.shops || !grants.routes) {
          setIsShortageModalOpen(true);
          return;
        }
        // Shortage editing needs Shops; routes display never does. Fetch on
        // this actual action rather than making every Routes reentry wait.
        const admitted = captureUiRead();
        void authenticatedFetch("/dispatch/shops", { cache: "no-store" })
          .then(raw => {
            if (!admitted()) return;
            const fresh = normalizeShops(raw);
            setShops(fresh);
            setReadParts(parts => ({ ...parts, shops: true }));
            if (actorScope && shortageDraftHydratedRef.current !== actorScope &&
                grants.shortageCreate && !activeShortageEditRef.current) {
              const recovered = restoreShortageDraft(actorScope, zones, fresh, drivers);
              if (recovered) {
                setShortageZoneId(recovered.zoneId); setShortageShopId(recovered.shopId);
                setShortageDriverId(recovered.driverId); setShortageDraft(recovered.rows);
              } else clearShortageDraft(actorScope);
              shortageDraftHydratedRef.current = actorScope;
            }
            setIsShortageModalOpen(true);
          })
          .catch(error => {
            if (!admitted()) return;
            const status = (error as { status?: number } | null)?.status;
            if (status === 401 || status === 403) {
              dispatchDeniedRef.current = true;
              dispatchFenceRef.current.revoke();
              clearDispatchPrivateState();
              setDispatchReadState("denied");
            } else toast.error(getErrorMessage(error));
          });
      },
      onBulkSchedule: () => {
        setSchedulingType("bulk");
        setSelectedBulkZoneIds(zones.map(z => z.id));
        setIsSchedulingModalOpen(true);
      },
    }, {
      table: canonicalRoutesTable,
      notices: canonicalRouteNotices,
      accessNotice: canonicalAccessNotice,
      postponedCount: tabReady ? pendingRoutes.filter(r => r.status === "postponed").length : null,
      hasPostponed: tabReady && pendingRoutes.some(r => r.status === "postponed"),
      onShowPostponed: () => setIsShowPostponedModalOpen(true),
    });
  }, [chromeBridge, activeTab, dispatchAdmitted, onDispatchRoute,
    reentryPending, reentryReadPending,
    inventoryAccess.isFetching, sourceAccess.isFetching, accessState, grants.shortages,
    grants.zoneManage, grants.routes, grants.zones, grants.launch,
    shortages.length, handleTabChange, zones, pendingRoutes, driverShortagesMap,
    archiveRouteFocus, tabReady, canonicalRoutesTable, readParts.shops, readParts.shortages,
    grants.shortageCreate, authenticatedFetch, actorScope, drivers, clearDispatchPrivateState]);

  const hostedRoutes = Boolean(chromeBridge && activeTab === "routes");
  return (
    <div className={hostedRoutes ? "contents" : "flex h-full min-h-0 w-full flex-1 flex-col"}>
      {!hostedRoutes && canonicalRouteNotices}
      {/* +++  تقليل الـ padding الخارجي ليتمدد المحتوى لليمين واليسار +++ */}
      {/* +++ الكي الجراحي: تحويل الحاوية لـ flex-1 لتمتص المساحة وإزالة الـ padding السفلي الزائد الذي يضرب القائمة الجانبية +++ */}
      {!hostedRoutes && (
      <div className="dispatch-content pt-2 pb-0 px-0 w-full h-full flex-1 min-h-0 flex flex-col"
        data-dispatch-workspace={activeTab} aria-busy={workspaceStatus === "loading"}>
        {canonicalAccessNotice}
        <>
          {activeTab === "routes" ? (
            <div key="routes" data-testid="dispatch-routes-workspace" ref={realWorkspaceRef} className="flex flex-col w-full gap-4 mt-4 h-full flex-1 min-h-0">
              <div className="dispatch-surface relative bg-white rounded-2xl border border-slate-200 flex flex-col shadow-sm pb-2 flex-1 min-h-0">

                {/* الشريطة العائمة */}
                <div className="dispatch-panel-label absolute -top-3.5 right-6 bg-gradient-to-r from-[#1e87bb] to-[#166a94] text-white px-4 py-1.5 rounded-lg text-sm font-black flex items-center gap-2 shadow-md z-20">
                  <Truck className="w-4 h-4" /> مناطق قيد العمل (الخطوط النشطة)
                </div>

                {/* شريط الأدوات */}
                <div className="p-3 pt-2 border-b border-slate-100 flex items-center justify-end bg-slate-50 rounded-t-2xl">
                  {(() => {
                    const hasPostponed = tabReady && pendingRoutes.some(r => r.status === "postponed");
                    return (
                      <button
                        onClick={() => setIsShowPostponedModalOpen(true)}
                        disabled={!tabReady}
                        /* +++ تكبير الزر عبر px-4 py-2 text-sm +++ */
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold shadow-sm  ${hasPostponed ? "bg-orange-50 border border-orange-500 text-orange-700 hover:bg-orange-100" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                      >
                        <Eye className="w-4 h-4" />
                        {hasPostponed && (
                          <span className="relative flex h-2 w-2">
                            <span className=" absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
                          </span>
                        )}
                        عرض المؤجل ({tabReady ? pendingRoutes.filter(r => r.status === "postponed").length : 0})
                      </button>
                    );
                  })()}
                </div>

                {/* +++ الكي الجراحي: نسف الـ vh واستخدام flex-1 min-h-0 ليتمدد الجدول حسب المساحة المتاحة فقط +++ */}
                <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar bg-white rounded-b-2xl">
                  {canonicalRoutesTable}
                </div>
              </div>
            </div>
          ) : activeTab === "launch" ? (
            <div key="launch" data-testid="dispatch-launch-workspace" ref={realWorkspaceRef} className="flex min-h-0 w-full flex-1 flex-col gap-2 overflow-y-auto custom-scrollbar pb-2">
              
              {/* D07: unresolved original UUID survives lost 201 and a full reload.
                  No new route can be started until authoritative readback settles it. */}
              {tabReady && grants.launch && actorScope && !routeLaunch.restoring && (routeLaunchPendingOwner || routeLaunch.hasUnresolved) && (
                <div data-testid="d07-route-recovery" role="status" aria-live="polite"
                  className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-slate-800">
                  <p className="font-medium">
                    {routeLaunchPendingOwner && (
                      String(routeLaunchPendingOwner.warehouseId) !== selectedSourceWarehouseId ||
                      String(routeLaunchPendingOwner.vehicleId) !== selectedVehicleId
                    )
                      ? (i18n.language.startsWith("ar")
                          ? "توجد عملية إطلاق أصلية معلقة على مستودع أو مركبة أخرى. ارجع إليها للتحقق."
                          : "An original route launch is pending for another warehouse or vehicle. Return to it to verify.")
                      : routeLaunch.message}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {routeLaunchPendingOwner && (
                      String(routeLaunchPendingOwner.warehouseId) !== selectedSourceWarehouseId ||
                      String(routeLaunchPendingOwner.vehicleId) !== selectedVehicleId
                    ) ? (
                      <button type="button" data-testid="d07-return-original"
                        disabled={!warehouses.some(w => w.id === String(routeLaunchPendingOwner.warehouseId) && w.can_execute) ||
                          !vehicles.some(v => v.id === String(routeLaunchPendingOwner.vehicleId) && v.can_execute)}
                        onClick={() => {
                          changeSourceWarehouse(String(routeLaunchPendingOwner.warehouseId));
                          setSelectedVehicleId(String(routeLaunchPendingOwner.vehicleId));
                        }}
                        className="rounded-lg bg-slate-800 px-3 py-2 font-bold text-white disabled:opacity-50">
                        {i18n.language.startsWith("ar") ? "العودة إلى الطلب الأصلي" : "Return to original request"}
                      </button>
                    ) : (
                      <>
                        <button type="button" data-testid="d07-verify-original"
                          disabled={!canLaunch || routeLaunch.busy}
                          onClick={() => { void verifyRouteLaunchOriginal("verify"); }}
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 font-bold disabled:opacity-50">
                          {i18n.language.startsWith("ar") ? "التحقق من الإطلاق" : "Verify original launch"}
                        </button>
                        {(routeLaunch.result.kind === "unknown" || routeLaunch.result.kind === "conflict") && (
                          <>
                          <button type="button" data-testid="d07-retry-original"
                            disabled={!canLaunch || !isWarehouseOpen || routeLaunch.busy}
                            onClick={() => { void verifyRouteLaunchOriginal("retry"); }}
                            className="rounded-lg bg-[#1e87bb] px-3 py-2 font-bold text-white disabled:opacity-50">
                            {i18n.language.startsWith("ar") ? "إعادة محاولة الطلب الأصلي" : "Retry original request"}
                          </button>
                          <button type="button"
                            disabled={!canLaunch || routeLaunch.busy}
                            onClick={() => { void verifyRouteLaunchOriginal("cancel"); }}
                            className="rounded-lg border border-slate-300 bg-white px-3 py-2 font-bold disabled:opacity-50">
                            {t("dispatchRouteLoad.cancelOriginal")}
                          </button>
                          </>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* ONE real launch operation: selectors, readiness, products and
                  final action share a continuous surface, not three cards. */}
              <section data-testid="dispatch-launch-workbench"
                className="dispatch-surface relative mt-4 flex min-h-[440px] min-w-0 w-full flex-1 flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div data-testid="dispatch-launch-border-title"
                  className="dispatch-panel-label absolute -top-3.5 start-6 z-20 flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#1e87bb] to-[#166a94] px-4 py-1.5 text-sm font-black text-white shadow-md">
                  <Rocket aria-hidden="true" className="h-4 w-4" />
                  {i18n.language.startsWith("ar") ? "إطلاق خط سير جديد" : "Launch a new route"}
                </div>
                <div className="dispatch-launch-config grid grid-cols-1 gap-x-2 gap-y-1 px-2.5 pb-1 pt-5 sm:grid-cols-2 xl:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
                
                <LaunchResourceSelect kind="zones"
                  label={i18n.language.startsWith("ar") ? "المنطقة" : "Zone"}
                  options={launchOptions?.zones ?? []}
                  pending={launchOptionsPending && (!launchOptions || Boolean(selectedZoneId)) && !launchAvailability.fresh}
                  value={tabReady ? selectedZoneId : ""} onChange={setSelectedZoneId}
                  disabled={!commandsAdmitted || !launchAvailability.fresh}
                  placeholder={i18n.language.startsWith("ar") ? "اختر المنطقة" : "Select zone"} />
                <LaunchResourceSelect kind="drivers"
                  label={i18n.language.startsWith("ar") ? "المندوب" : "Representative"}
                  options={launchOptions?.drivers ?? []}
                  pending={launchOptionsPending && (!launchOptions || Boolean(selectedDriverId)) && !launchAvailability.fresh}
                  value={tabReady ? selectedDriverId : ""}
                  onChange={next => { setCustodyRecoveryVehicle(null); setSelectedDriverId(next); }}
                  disabled={!commandsAdmitted || !launchAvailability.fresh}
                  placeholder={i18n.language.startsWith("ar") ? "اختر المندوب" : "Select representative"} />
                <LaunchResourceSelect kind="vehicles"
                  label={i18n.language.startsWith("ar") ? "السيارة" : "Vehicle"}
                  options={launchOptions?.vehicles ?? []}
                  pending={launchOptionsPending && (!launchOptions || Boolean(selectedVehicleId)) && !launchAvailability.fresh}
                  value={tabReady ? selectedVehicleId : ""}
                  onChange={next => { setCustodyRecoveryVehicle(null); setSelectedVehicleId(next); }}
                  onBlockedVehicleReview={custodyRecoveryAuthorized ? vehicle => {
                    // Never turn disabled resources into selected launch assets.
                    if (vehicle.available || !actorScope || !launchAvailability.fresh) return;
                    setCustodyRecoveryVehicle({ actor: actorScope, vehicle });
                  } : undefined}
                  disabled={!commandsAdmitted || !launchAvailability.fresh}
                  placeholder={i18n.language.startsWith("ar") ? "اختر السيارة" : "Select vehicle"} />
                <LaunchResourceSelect kind="warehouses"
                  label={i18n.language.startsWith("ar") ? "مستودع المصدر" : "Source warehouse"}
                  options={launchOptions?.warehouses ?? []}
                  pending={launchOptionsPending && (!launchOptions || Boolean(selectedSourceWarehouseId)) && !launchAvailability.fresh}
                  value={tabReady ? selectedSourceWarehouseId : ""} onChange={changeSourceWarehouse}
                  disabled={!commandsAdmitted || !launchAvailability.fresh}
                  placeholder={i18n.language.startsWith("ar") ? "اختر مستودع المصدر" : "Select source warehouse"} />
                {/* C03: the blocked car is NEVER the selected launch car.
                    Mount its verified review independently from the selector. */}
                {custodyRecoveryVehicle && custodyRecoveryVehicle.actor === actorScope &&
                  custodyRecoveryAuthorized && (
                  <div className="col-span-full min-w-0" data-testid="c03-dispatch-recovery-host">
                    <VehicleCustodyRecoveryEntry
                      key={`${custodyRecoveryVehicle.actor}:${custodyRecoveryVehicle.vehicle.id}`}
                      vehicleId={custodyRecoveryVehicle.vehicle.id}
                      vehicleLabel={custodyRecoveryVehicle.vehicle.label}
                      reasonCode={custodyRecoveryVehicle.vehicle.code}
                      // Custody receiver eligibility is NOT launch availability:
                      // an assigned FIELD rep may physically receive another
                      // vehicle while barred from starting a new route. Use
                      // real same-company /dispatch/init identities; C02
                      // independently verifies exact active FIELD authority.
                      drivers={drivers.map(driver => ({ id: driver.id, label: driver.name }))}
                      selectedDriverId={selectedDriverId}
                      actorScope={actorScope}
                      fetch={authenticatedFetch}
                      openOnMount
                      authorized={() => custodyRecoveryAuthorized &&
                        isDashboardSessionCurrent(session!)}
                      onAccepted={() => {
                        // Never assume an ACCEPTED epoch makes a car launchable.
                        // Force a fresh signed resource read; the existing
                        // fail-closed selectionBlocked controls every command.
                        setCustodyRecoveryVehicle(null);
                        setCustodyAvailabilityRevision(value => value + 1);
                      }}
                    />
                  </div>
                )}
                <div ref={setLaunchActionsHost} data-testid="dispatch-launch-actions-slot"
                  className="col-span-full flex min-h-10 min-w-0 items-center justify-end sm:col-span-2 xl:col-span-1" />
                {launchAvailability.error && tabReady && <p role="alert"
                  className="col-span-full text-xs text-amber-800">
                  {i18n.language.startsWith("ar")
                    ? "تعذر التحقق من التوفر الحالي للمصادر؛ لا يمكن إطلاق الخط قبل إعادة التحقق."
                    : "Current resource availability is unverified; route launch is blocked until authoritative verification."}
                </p>}
                {/* Commercial readiness belongs to the same four-selector
                    launch configuration, not a second full-width page card.
                    Worker2 owns the panel internals; its real props and
                    Backend verification stay unchanged. */}
                <div data-testid="dispatch-launch-readiness" className="col-span-full min-w-0">
                  <CommercialPreflightPanel language={i18n.language}
                    status={tabReady && launchResourcesReady ? commercialPreflight.status : "choose"}
                    evidence={tabReady && launchResourcesReady ? commercialPreflight.evidence : null}
                    onRefresh={commercialPreflight.refresh}
                    onNavigateToTab={(next) => { if (tabAllowed(next)) handleTabChange(next); }}
                    canNavigateToTab={(next) => tabAllowed(next)} />
                </div>
              </div>

              <RouteLoadProductTable pending={!presentationProductScope || (!tabReady && !vehicleCustodyReady)}
                vehicleId={presentationProductScope ? selectedVehicleId : ""}
                warehouseId={presentationProductScope ? selectedSourceWarehouseId : ""}
                scope={presentationProductScope}
                current={presentationProductScope && vehicleCustodyReady ? routeLoadCurrent : {}}
                targets={presentationProductScope && vehicleCustodyReady ? routeLoadTargets : {}}
                units={presentationProductScope && vehicleCustodyReady ? routeLoadUnits : {}}
                names={presentationProductScope && vehicleCustodyReady ? routeLoadNames : {}}
                custodyReady={vehicleCustodyReady} commandReady={commandsAdmitted && vehicleCustodyReady}
                actionsHost={launchActionsHost} intentScope={`${selectedZoneId}:${selectedDriverId}`}
                refreshedUnitIds={currentStockReview?.changedUnits}
                rejection={routeRejectionMessage
                  ? { productId: rejection?.productId ?? null, message: routeRejectionMessage } : undefined}
                onClear={() => setRouteLoadTargets({})}
                onRestoreClear={(previous) => {
                  if (commandsAdmitted && vehicleCustodyReady) setRouteLoadTargets(previous);
                }}
                onTargetChange={(id, name, unit, value) => {
                  if (value === INVALID_ROUTE_LOAD_TARGET && actorScope) {
                    // An invalid typed draft must not resurrect an older valid stored command.
                    clearRouteLoadDraft(actorScope, selectedSourceWarehouseId,
                      selectedVehicleId, selectedZoneId, selectedDriverId);
                  }
                  setRouteLoadTargets((previous) => ({ ...previous, [id]: value }));
                  setRouteLoadUnits((previous) => ({ ...previous, [id]: unit }));
                  setRouteLoadNames((previous) => ({ ...previous, [id]: name }));
                }} />

              {tabReady && currentStockReview && currentStockReview.phase !== "accepted" && (
                <div className="flex flex-wrap items-center gap-2 px-3 text-xs text-slate-700" role="status">
                  {t(currentStockReview.phase === "loading" ? "dispatchRouteLoad.refreshingVehicleStock"
                    : currentStockReview.phase === "failed" ? "dispatchRouteLoad.vehicleStockRefreshFailed"
                      : "dispatchRouteLoad.reviewRefreshedStock")}
                  {currentStockReview.phase === "failed" && <button type="button"
                    disabled={!commandsAdmitted} onClick={reloadStockForReview}
                    className="rounded-md border border-slate-300 px-2 py-1 font-semibold">
                    {t("common.retry")}
                  </button>}
                  {currentStockReview.phase === "review" && <button type="button"
                    disabled={!commandsAdmitted || !vehicleCustodyReady}
                    onClick={() => setStockReview({ ...currentStockReview, phase: "accepted" })}
                    className="rounded-md border border-slate-300 px-2 py-1 font-semibold">
                    {t("dispatchRouteLoad.confirmStockReview")}
                  </button>}
                </div>
              )}

              {/* The single operation footer remains reachable during large
                  product window scrolling; it is NOT a third card. */}
              <div data-testid="dispatch-launch-floating-action" className="pointer-events-none sticky bottom-2 z-20 bg-transparent px-3 pb-2 pt-0">
                <div className="flex items-center justify-end">
                  {checkingLaunch && <span id="dispatch-launch-checking" role="status"
                    className="me-2 text-xs text-slate-600">{t("dispatchRouteLoad.checkingLaunch")}</span>}
                  <button
                    aria-describedby={checkingLaunch ? "dispatch-launch-checking" : undefined}
                    disabled={!commandsAdmitted || !launchResourcesReady || !launchShopsReady || !canLaunch || !commercialPreflight.canLaunch || routeLaunch.busy ||
                      !vehicleCustodyReady || pendingStockReview ||
                      routeLaunch.hasUnresolved || Boolean(routeLaunchPendingOwner) ||
                      Object.values(routeLoadTargets).some(value => value === INVALID_ROUTE_LOAD_TARGET)}
                    onClick={() => { void handleDispatchRoute(); }}
                    className="pointer-events-auto inline-flex min-h-11 w-auto max-w-full items-center justify-center gap-2 rounded-lg bg-[#1e87bb] px-5 py-2 text-sm font-extrabold text-white shadow-lg hover:bg-[#166a94] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e87bb] focus-visible:ring-offset-2"
                  >
                    <Rocket className="w-5 h-5" /> {preflightCopy(i18n.language, "launch")}
                  </button>
                </div>
              </div>
              </section>

            </div>
          ) : (
            <div key="zones" data-testid="dispatch-zones-workspace" ref={realWorkspaceRef} className="dispatch-zones-workbench flex flex-col xl:flex-row gap-4 h-full flex-1 min-h-0 w-full mt-[4px]">
              <div className="w-full xl:w-[29%] flex min-h-0 flex-col gap-4">
                <div className="dispatch-surface flex h-full flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex flex-col gap-3 border-b border-slate-100 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-bold text-slate-800">
                        {zoneCopy("zonesTitle", {count:zoneListReady?zones.length:"-"})}
                      </h2>
                      <div className="flex flex-wrap items-center gap-2">
                        {canReadZoneArchive && <button type="button"
                          onClick={() => { fetchArchivedZones(); setIsZoneRecycleBinOpen(true); }}
                          className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-bold text-slate-600 focus-visible:ring-2">
                          {zoneCopy("zonesArchived")}
                        </button>}
                        {grants.zoneManage && <button type="button" onClick={() => {
                          if (zoneSaveUncertain) { setIsZoneModalOpen(true); return; }
                          setEditingZoneId(null); setZoneFormName(""); setIsZoneModalOpen(true);
                        }} className="rounded-lg border border-[#1e87bb]/20 px-2 py-1.5 text-xs font-bold text-[#1e87bb] focus-visible:ring-2">
                          <Plus aria-hidden="true" className="me-1 inline-block h-3.5 w-3.5"/>
                          {zoneCopy("zoneAdd")}
                        </button>}
                      </div>
                    </div>
                    {tabReady && shopScope==="authorized_routes" && (
                      <p role="status" className="rounded-lg border border-amber-200 bg-amber-50 p-2 text-xs text-amber-800">
                        {dispatchUiText(i18n.language,"shopRestrictedScope")}
                      </p>
                    )}
                    <label className="relative block">
                      <Search aria-hidden="true" className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/>
                      <span className="sr-only">{zoneCopy("zoneSearch")}</span>
                      <input type="search" value={zoneSearchQueryMain}
                        onChange={event=>setZoneSearchQueryMain(event.target.value)}
                        placeholder={zoneCopy("zoneSearch")}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 ps-9 pe-3 text-xs focus-visible:ring-2 focus-visible:ring-[#1e87bb]"/>
                    </label>
                  </div>
                  <ul className="flex-1 space-y-1 overflow-y-auto p-2">
                    {!zoneListReady && <li role="status" data-testid="dispatch-zones-read-status"
                      className="p-4 text-sm text-slate-500">{zoneCopy("zoneLoading")}</li>}
                    {(zoneListReady?zones:[]).filter(zone=>zone.name.toLocaleLowerCase(i18n.language).includes(zoneSearchQueryMain.toLocaleLowerCase(i18n.language)))
                      .map(zone=><li key={zone.id}>
                        <ZoneListItem zone={zone} language={i18n.language}
                          selected={selectedZoneIdForZones===zone.id}
                          disabled={isSaving || zoneSaveBusy || zoneArchiveBusy}
                          canManage={grants.zoneManage}
                          onSelect={id=>{
                            if (id===selectedZoneIdForZones) return;
                            if (isEditMode && (hasUnsavedChanges || needsReconciliation)) {
                              toast.error(shopOrderText(i18n.language,"changeZoneFirst")); return;
                            }
                            setSelectedZoneIdForZones(id); setIsEditMode(false); setSelectedShopIds([]);
                          }}
                          onEdit={target=>{
                            setZoneFormName(target.name); setEditingZoneId(target.id);
                            setZoneSaveUncertain(false); zoneSaveEvidenceRef.current=null;
                            setIsZoneModalOpen(true);
                          }}
                          onSchedule={target=>{
                            if (isEditMode && (hasUnsavedChanges || needsReconciliation) && target.id!==selectedZoneIdForZones) {
                              toast.error(shopOrderText(i18n.language,"changeZoneFirst")); return;
                            }
                            setSelectedZoneIdForZones(target.id);setSchedulingType("local");
                            setSchedulingForm({frequency:frequencyFromDays(target.intervalDays),startDate:target.startDate||""});
                            setCustomDays(target.intervalDays && ![7,14,30].includes(target.intervalDays)?target.intervalDays:14);
                            setScheduleFeedback(null);setIsSchedulingModalOpen(true);
                          }}
                          onArchive={target=>{
                            if (isEditMode && (hasUnsavedChanges || needsReconciliation)) {
                              toast.error(shopOrderText(i18n.language,"changeZoneFirst")); return;
                            }
                            setZoneToKill(target);setConfirmName("");setZoneArchiveUncertain(false);setIsSuicideModalOpen(true);
                          }}
                        />
                      </li>)}
                  </ul>
                </div>
              </div>

              {/* +++ تم وضع قائمة المحلات ثانياً (على اليسار في RTL) وتوسيع عرضها لـ 75% +++ */}
              <div className="w-full min-w-0 xl:flex-1 flex flex-col gap-4 min-h-0">
                <div className="dispatch-surface bg-white rounded-2xl border border-slate-200 flex flex-col h-full shadow-sm relative">
                  <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 shrink-0 min-w-0"><div className="flex min-w-0 flex-1 flex-wrap items-center gap-3"><h2 className="text-lg font-bold text-slate-800 shrink-0">{zoneCopy("shopsTitle")}</h2><div className="relative min-w-0 w-full sm:w-auto"><Search className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><input type="search" value={shopSearchQuery} onChange={e => setShopSearchQuery(e.target.value)} placeholder={zoneCopy("shopsSearch")} className="rounded-xl border border-slate-200 bg-slate-50 pe-9 ps-4 py-2 text-sm focus:ring-2 focus:ring-[#1e87bb]/20 outline-none w-full sm:w-80 max-w-full min-w-0 " /></div></div><div className="flex min-w-0 flex-wrap items-center justify-end gap-2">{isEditMode ? (<><button onClick={handleCancelReorder} disabled={isSaving} className="px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2  shadow-sm border border-slate-200 text-slate-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 disabled:opacity-50"><XCircle className="w-4 h-4" /> {shopOrderText(i18n.language, "cancel")}</button><button onClick={handleSaveReorder} disabled={isSaving || (!hasUnsavedChanges && !needsReconciliation)} className={`px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2  shadow-sm ${hasUnsavedChanges || needsReconciliation ? 'bg-emerald-500 hover:bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400 cursor-not-allowed'} disabled:opacity-60`}>{isSaving ? <><Loader2 className="w-4 h-4 " /> {shopOrderText(i18n.language, "saving")}</> : <><Save className="w-4 h-4" /> {shopOrderText(i18n.language, needsReconciliation ? "retryConfirm" : "save")}</>}</button></>) : (grants.zoneManage && <button onClick={() => { savedShopsRef.current = shops; setIsEditMode(true); }} className="px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2  shadow-sm border border-slate-200 text-slate-600 hover:bg-slate-50"><Pencil className="w-4 h-4" />{shopOrderText(i18n.language, "edit")}</button>)}{grants.zoneManage && <ZoneShopHeaderActions language={i18n.language}
                    onOpenArchive={() => setShowRecycleBin(true)}
                    onAddShop={() => {
                      if (!canOpenShopForm(hasUnsavedChanges, needsReconciliation) || isSaving) {
                        toast.error(shopOrderText(i18n.language, "changeZoneFirst"));
                        return;
                      }
                      setEditingShopId(null);
                      setShopForm(emptyShopForm(selectedZoneIdForZones));
                      setIsShopModalOpen(true);
                    }}
                  />}</div></div>
                  {tabReady && shopSearchQuery.trim() && <p role="status" className="border-b border-sky-200 bg-sky-50 px-4 py-2 text-xs text-sky-900">
                    {zoneCopy("searchScope")}
                  </p>}
                  <ShopOrderScopeNotice language={i18n.language}
                    selectedZoneName={tabReady ? (zones.find(z => z.id === selectedZoneIdForZones)?.name || "") : ""}
                    hasOutsideZoneMatches={tabReady && shopsInSelectedZone.some(s => s.zoneId !== selectedZoneIdForZones)}
                    isEditMode={tabReady && isEditMode} />
                  <ShopTable pending={!tabReady} shops={tabReady ? shopsInSelectedZone : []} zones={tabReady ? zones : []} isEditMode={tabReady && grants.zoneManage && isEditMode && !recoveryBlocked}
                    language={i18n.language} isSaving={isSaving || recoveryBlocked} selectedShopIds={selectedShopIds} allFilteredShops={tabReady && shopSearchQuery.trim() ? shopsInSelectedZone : null} selectedZoneIdForZones={selectedZoneIdForZones} onToggleSelectAll={() => setSelectedShopIds(prev => zoneSelection.eligibleVisible.length > 0 &&
                      zoneSelection.eligibleVisible.every(shop=>prev.includes(shop.id)) ? [] :
                      zoneSelection.eligibleVisible.map(shop=>shop.id))}
                    onToggleSelectShop={id => {
                      if (!zoneSelection.eligibleVisible.some(shop=>shop.id===id)) return;
                      setSelectedShopIds(prev=>prev.includes(id)?prev.filter(other=>other!==id):[...prev,id]);
                    }} onSequenceChange={changeShopSequence} onEditShop={s => {
                       if (!grants.zoneManage) return;
                       if (!canOpenShopForm(hasUnsavedChanges, needsReconciliation) || isSaving) {
                         toast.error(shopOrderText(i18n.language, "changeZoneFirst"));
                         return;
                       }
                       setShopForm(existingShopForm(s)); setEditingShopId(s.id); setIsShopModalOpen(true);
                     }} onArchiveShop={id => {
                    if (!grants.zoneManage) return;
                    if (isEditMode) {
                      // +++ الكي الجراحي: استخدام نافذة النظام الموحدة بدلاً من نافذة المتصفح البدائية +++
                      setConfirmDialog({
                        isOpen: true,
                        title: zoneCopy("shopArchiveDraftTitle"),
                        message: zoneCopy("shopArchiveDraftWarning"),
                        onConfirm: () => {
                          setShops(prev => prev.map(s => s.id === id ? { ...s, archived: true } : s));
                          setZones(prev => sortZones(prev.map(z => z.id === shops.find(s => s.id === id)?.zoneId ? { ...z, shopsCount: Math.max(0, (z.shopsCount || 0) - 1) } : z)));
                          setHasUnsavedChanges(true);
                          setConfirmDialog(d => ({ ...d, isOpen: false }));
                          toast.info(zoneCopy("shopArchiveDraftNotice"));
                        }
                      });
                    } else {
                      // الأرشفة الفورية العادية إذا لم يكن في وضع التعديل
                      setConfirmDialog({
                        isOpen: true,
                        title: zoneCopy("shopArchiveNowTitle"),
                        message: zoneCopy("shopArchiveNowWarning"),
                        onConfirm: async () => {
                          const admitted = captureUiRead();
                          try {
                            await authenticatedFetch("/dispatch/shops/bulk_update", { method: "PUT", body: JSON.stringify([{ id, archived: true }]) });
                            if (!admitted()) return;
                            setShops(prev => prev.map(s => s.id === id ? { ...s, archived: true } : s));
                            fetchInitialData();
                            toast.success(zoneCopy("shopArchiveNowSuccess"));
                          } catch (err: unknown) { if (admitted()) toast.error(zoneCopy("shopArchiveNowFailed", {reason: apiErrorMessage(err, zoneCopy("permissionDenied"))})); }
                          finally { if (admitted()) setConfirmDialog(d => ({ ...d, isOpen: false })); }
                        }
                      });
                    }
                  }} onDragStart={(e, id) => e.dataTransfer.setData("shopId", id)} onDrop={(e, targetId) => { if (grants.zoneManage) dropShopInZone(e.dataTransfer.getData("shopId"), targetId); }} />
                  {tabReady && grants.zoneManage && isEditMode && selectedShopIds.length>0 &&
                    <ZoneBulkSelectionBar language={i18n.language}
                      visibleSelected={zoneSelection.visibleSelectedIds.length}
                      totalSelected={selectedShopIds.length}
                      visibleRows={shopsInSelectedZone.length}
                      eligibleVisibleRows={zoneSelection.eligibleVisible.length}
                      hiddenSelected={zoneSelection.hiddenSelectedCount}
                      draftBlocked={isSaving || hasUnsavedChanges || needsReconciliation}
                      draftReason={shopOrderText(i18n.language,"changeZoneFirst")}
                      onKeepVisible={()=>setSelectedShopIds(zoneSelection.visibleSelectedIds)}
                      onClear={()=>setSelectedShopIds([])}
                      onMove={()=>{
                        if (zoneSelection.blocked || zoneSelection.visibleSelectedIds.length===0)
                          return toast.error(zoneCopy("bulkSelectionBlocked"));
                        if (isSaving || hasUnsavedChanges || needsReconciliation)
                          return toast.error(shopOrderText(i18n.language,"changeZoneFirst"));
                        setIsBulkTransferModalOpen(true);
                      }}
                      onArchive={()=>{
                        if (zoneSelection.blocked || !zoneSelection.visibleSelectedIds.length)
                          return toast.error(zoneCopy("bulkSelectionBlocked"));
                        if (isSaving || hasUnsavedChanges || needsReconciliation)
                          return toast.error(shopOrderText(i18n.language,"changeZoneFirst"));
                        const snapshot=zoneSelection.visibleSelectedIds.slice();
                        setConfirmDialog({
                          isOpen:true,
                          title:zoneCopy("bulkArchiveTitle"),
                          message:zoneCopy("bulkArchiveWarning",{count:snapshot.length}),
                          onConfirm:async ()=>{
                            if (isSaving || hasUnsavedChanges || needsReconciliation)
                              return toast.error(shopOrderText(i18n.language,"changeZoneFirst"));
                            const current=zoneShopSelection(shopsInSelectedZone,selectedShopIds,selectedZoneIdForZones);
                            if (current.blocked || snapshot.length!==current.visibleSelectedIds.length ||
                                snapshot.some(id=>!current.visibleSelectedIds.includes(id)))
                              return toast.error(zoneCopy("bulkSelectionBlocked"));
                            const admitted=captureUiRead();
                            try {
                              await authenticatedFetch("/dispatch/shops/bulk_update",{
                                method:"PUT",body:JSON.stringify(snapshot.map(id=>({id,archived:true}))),
                              });
                              if (!admitted()) return;
                              setShops(prev=>prev.map(shop=>snapshot.includes(shop.id)?{...shop,archived:true}:shop));
                              setSelectedShopIds([]);
                              setConfirmDialog(prev=>({...prev,isOpen:false}));
                              void fetchInitialData();
                              toast.success(zoneCopy("bulkArchiveSuccess"));
                            } catch(error:unknown) {
                              if (admitted()) toast.error(zoneCopy("bulkArchiveFailed",{
                                reason:apiErrorMessage(error,zoneCopy("bulkSelectionBlocked")),
                              }));
                            }
                          },
                        });
                      }}
                    />}
{grants.zoneManage && <div className="p-4 bg-slate-50 border-t border-slate-100 shrink-0">
                    <ZoneShopImportAction language={i18n.language} onOpenImport={() => setIsBulkImportModalOpen(true)} />
                  </div>}
                </div>
              </div>
            </div>
          )}
        </>
      </div>
      )}

      {dispatchAdmitted && grants.shortages && isShortageModalOpen && (
      <ShortageModal
        canCreate={grants.shortageCreate && grants.routes}
        canCancel={grants.shortageCancel}
        canEdit={grants.shortageEdit && grants.routes}
        focusShortageId={archiveShortageFocus}
        isOpen={isShortageModalOpen}
        onClose={() => { setArchiveShortageFocus(null); handleCloseShortageModal(); }}
        zones={zones}
        activeShops={activeShops}
        shortageZoneId={shortageZoneId}
        shortageShopId={shortageShopId}
        onZoneChange={id => { setShortageZoneId(id); setShortageShopId(""); }}
        onShopChange={id => { setShortageShopId(id); }}
        productScope={productScope}
        shortageDraft={shortageDraft}
        onAddProductToDraft={handleAddProductToDraft}
        onRemoveProductFromDraft={idx => setShortageDraft(p => p.filter((_, i) => i !== idx))}
        onUpdateDraftQty={(idx, qty) => setShortageDraft(p => p.map((d, i) => i === idx ? { ...d, quantity: qty } : d))}
        onClearDraft={() => setShortageDraft([])}
        onConfirmShortages={handleAddShortage}
        shortages={shortages}
        drivers={drivers}
        shortageDriverId={shortageDriverId}
        onDriverChange={setShortageDriverId}
        editingShortageIds={editingShortageIds}
        onCancelEdit={() => { setShortageDraft([]); setEditingShortageIds([]); setShortageZoneId(""); setShortageShopId(""); setShortageDriverId(""); }}
        onDeleteShortage={id => {
          if (shortageUrgent.unresolved || shortageGroup.hasUnresolved || shortageGroup.isBusy || shortageGroup.blocked) {
            toast.info(groupText(i18n.language, "different")); return;
          }
          setConfirmDialog({ isOpen: true, title: "تأكيد الحذف", message: "هل أنت متأكد من حذف هذا الطلب نهائياً؟", onConfirm: async () => { try {
            if (shortageUrgent.unresolved || shortageGroup.hasUnresolved || shortageGroup.isBusy || shortageGroup.blocked) {
              toast.info(groupText(i18n.language, "different")); return;
            }
            await authenticatedFetch(`/dispatch/shortages/${id}`, { method: "DELETE" }); setShortages(prev => prev.filter(s => s.id !== id)); toast.success("تم حذف الطلب بنجاح"); } catch (e: unknown) { toast.error("خطأ في الحذف: " + getErrorMessage(e)); } finally { setConfirmDialog(d => ({ ...d, isOpen: false })); } } }); }}
        onDeleteShortageGroup={handleDeleteShortageGroup}
        onEditShortageGroup={handleEditShortageGroup}
        urgentPromotion={shortageUrgent}
        commandRecovery={{
          pending: shortageCommand.pending,
          blocked: shortageCommand.blocked,
          busy: shortageCommand.busy,
          feedback: shortageCommand.feedback,
          onRetry: () => { void shortageCommand.retry(); },
          onVerify: () => { void shortageCommand.verify(); },
        }}
        groupRecovery={{
          pending: shortageGroup.pending,
          blocked: shortageGroup.blocked,
          restoring: shortageGroup.restoring,
          busy: shortageGroup.busy,
          feedback: shortageGroup.feedback,
          httpReference: shortageGroup.httpReference,
          onRetry: () => { void shortageGroup.retry(); },
        }}
      />
      )}
      <ScheduleModal isOpen={dispatchAdmitted && isSchedulingModalOpen} onClose={() => { setIsSchedulingModalOpen(false); setBulkZoneSearch(""); }} schedulingType={schedulingType} zones={zones} selectedZoneIdForZones={selectedZoneIdForZones} bulkZoneSearch={bulkZoneSearch} onBulkZoneSearchChange={setBulkZoneSearch} selectedBulkZoneIds={selectedBulkZoneIds} onToggleBulkZoneSelection={id => setSelectedBulkZoneIds(prev => prev.includes(id) ? prev.filter(bid => bid !== id) : [...prev, id])} onToggleAllBulkZones={() => { const filtered = zones.filter(z => z.name.toLowerCase().includes(bulkZoneSearch.toLowerCase())).map(z => z.id); setSelectedBulkZoneIds(prev => filtered.every(id => prev.includes(id)) ? prev.filter(id => !filtered.includes(id)) : Array.from(new Set([...prev, ...filtered]))); }} schedulingForm={schedulingForm} onSchedulingFormChange={setSchedulingForm} customDays={customDays} onCustomDaysChange={setCustomDays} onUpdateScheduling={() => { void handleUpdateScheduling("update"); }}
        onClearScheduling={() => { void handleUpdateScheduling("clear"); }}
        busy={scheduleBusy} feedback={scheduleFeedback} />
      <RouteLifecyclePanel
        isOpen={dispatchAdmitted && isLifecycleModalOpen}
        onClose={() => setIsLifecycleModalOpen(false)}
        route={currentLifecycleRoute}
        assignment={parseRouteAssignmentProof(currentLifecycleRoute)}
        drivers={drivers.map(d => ({ id: d.id, label: d.name }))}
        vehicles={vehicles.filter(v => v.can_execute === true)
          .map(v => ({ id: v.id, label: v.label }))}
        selectedDriver={lifecycleDriverId}
        selectedVehicle={lifecycleVehicleId}
        onDriverChange={setLifecycleDriverId}
        onVehicleChange={setLifecycleVehicleId}
        initialAction={lifecycleAction}
        actorScope={actorScope}
        fetch={authenticatedFetch}
        authorized={lifecycleAuthorized}
        onCommitted={() => {
          setIsLifecycleModalOpen(false);
          toast.success(i18n.language.startsWith("ar") ? "تم تنفيذ أمر الخط وتأكيده" : "Route command confirmed");
          // Read the committed WAITING/ACTIVE route through the same
          // session-scoped, permission-fenced publisher as ordinary page
          // refreshes. captureUiRead() used to drop a genuine HTTP 200 after
          // a modal/context transition, leaving the old ACTIVE card painted.
          fetchInitialData("routes");
        }}
      />
      {dispatchAdmitted && isRouteModalOpen && (
      <RouteManagementModal
        isOpen={isRouteModalOpen}
        onClose={() => setIsRouteModalOpen(false)}
        routeModalType={routeModalType}
        activeRoute={activeRouteContext}
        drivers={drivers}
        transferDriverId={transferDriverId}
        onTransferDriverChange={setTransferDriverId}
        vehicles={vehicles}
        selectedVehicleId={selectedVehicleId}
        onVehicleChange={setSelectedVehicleId}
        onAdjustLoad={() => {
          if (!activeRouteContext) return;
          setInventoryRoute(activeRouteContext);
          setIsRouteModalOpen(false);
          setIsInventoryModalOpen(true);
        }}
        onConfirmAction={handleConfirmRouteAction}
      />
      )}
      <ShopFormModal isOpen={dispatchAdmitted && grants.zoneManage && isShopModalOpen} onClose={() => {
        if (canCloseShopForm(isSaving, shopNeedsVerification)) setIsShopModalOpen(false);
      }}
        editingShopId={editingShopId} shopForm={shopForm}
        onShopFormChange={next => { if (!isSaving && !shopNeedsVerification) setShopForm(next); }}
        zones={zones}
        onSave={handleSaveShop} onVerify={verifyShopSave}
        onLeaveUncertain={leaveUncertainShopCreate} needsManualReconciliation={shopCreateNeedsReview}
        needsEditReview={shopEditNeedsReview} restoring={shopCreateRestoring} recoveryUnreadable={shopCreateUnreadable}
        localTrackingId={shopCreateTrackingId} serverReference={shopCreateServerRef}
        language={i18n.language}
        saving={isSaving} needsVerification={shopNeedsVerification} canViewFinances={canReadShopFinances}
        finance={shopFinance} financeLoading={shopFinanceLoading} feedback={shopFormFeedback} />
      <RecycleBinModal
        isOpen={dispatchAdmitted && grants.zoneManage && showRecycleBin}
        onClose={() => setShowRecycleBin(false)}
        recycleSearchQuery={recycleSearchQuery}
        onRecycleSearchQueryChange={setRecycleSearchQuery}
        filteredRecycleBin={filteredRecycleBin}
        zones={[...zones, ...archivedZones]}
        onRestoreShop={async (id) => {
          const admitted = captureUiRead();
          const shopToRestore = shops.find(s => s.id === id);
          const isZoneActive = zones.some(z => z.id === shopToRestore?.zoneId);

          if (!isZoneActive && shopToRestore) {
            setRestorePromptShop(shopToRestore); // تفعيل النافذة المتطورة
            return;
          }

          try {
            await authenticatedFetch("/dispatch/shops/bulk_update", {
              method: "PUT",
              body: JSON.stringify([{ id, archived: false }])
            });
            if (!admitted()) return;
            setShops(prev => prev.map(s => s.id === id ? { ...s, archived: false } : s));
            setZones(prev => sortZones(prev.map(z => z.id === archivedShops.find(s => s.id === id)?.zoneId ? { ...z, shopsCount: (z.shopsCount || 0) + 1 } : z)));
            fetchInitialData();
            toast.success("تم استعادة المحل بنجاح");
          } catch (err: unknown) { if (admitted()) toast.error(getErrorMessage(err)); }
        }}
      />
      <BulkTransferModal isOpen={dispatchAdmitted && grants.zoneManage && isBulkTransferModalOpen}
        onClose={()=>setIsBulkTransferModalOpen(false)}
        selectedShopIds={zoneSelection.visibleSelectedIds}
        zones={zones} selectedZoneIdForZones={selectedZoneIdForZones}
        targetTransferZoneId={targetTransferZoneId}
        onTargetTransferZoneChange={setTargetTransferZoneId}
        onConfirm={async ()=>{
          if (!targetTransferZoneId) return toast.error(zoneCopy("bulkTargetRequired"));
          if (zoneSelection.blocked || !zoneSelection.visibleSelectedIds.length)
            return toast.error(zoneCopy("bulkSelectionBlocked"));
          if (isSaving || hasUnsavedChanges || needsReconciliation)
            return toast.error(shopOrderText(i18n.language,"changeZoneFirst"));
          const affected=zoneSelection.visibleSelectedIds.slice();
          const admitted=captureUiRead();
          try {
            await authenticatedFetch("/dispatch/shops/bulk_update",{
              method:"PUT",body:JSON.stringify(
                affected.map(id=>({id,zoneId:targetTransferZoneId,sequence:999,archived:false})),
              ),
            });
            if (!admitted()) return;
            setShops(prev=>prev.map(shop=>affected.includes(shop.id)
              ? {...shop,zoneId:targetTransferZoneId,sequence:999}:shop));
            setSelectedShopIds([]);
            setIsBulkTransferModalOpen(false);setTargetTransferZoneId("");
            void fetchInitialData();
            toast.success(zoneCopy("bulkMoveSuccess"));
          } catch (error:unknown) {
            if (admitted()) toast.error(zoneCopy("bulkMoveFailed",{
              reason:apiErrorMessage(error,zoneCopy("bulkSelectionBlocked")),
            }));
          }
        }} />
      {/* +++ نافذة تعديل الحمولة +++ */}
      <AdjustInventoryModal
        companyId={sourceAccess.data?.company_id}
        principalId={sourceAccess.data?.principal_id}
        isOpen={dispatchAdmitted && isInventoryModalOpen}
        onClose={() => setIsInventoryModalOpen(false)}
        route={pendingRoutes.find((route) => route.id === inventoryRoute?.id) ?? inventoryRoute}
        onSuccess={() => { fetchInitialData(); }}
      />

      {/* +++ رادار الحوالات المصفح +++ */}
      <TransfersRadarModal
        isOpen={dispatchAdmitted && isRadarModalOpen}
        onClose={() => {
          setIsRadarModalOpen(false);
          setRadarFocusTransferId(null);
          setRadarOpenCancel(false);
        }}
        route={radarRoute}
        focusTransferId={radarFocusTransferId}
        openCancelForFocus={radarOpenCancel}
      />

      <ZoneModal isOpen={dispatchAdmitted && grants.zoneManage && isZoneModalOpen}
        onClose={() => {
          if (zoneSaveBusy || zoneSaveUncertain) return;
          setIsZoneModalOpen(false);setZoneFormName("");setEditingZoneId(null);
          zoneSaveEvidenceRef.current=null;
        }}
        editingZoneId={editingZoneId} zoneFormName={zoneFormName}
        onZoneFormNameChange={setZoneFormName} onSave={handleSaveZone}
        onVerify={verifyZoneSave} busy={zoneSaveBusy} uncertain={zoneSaveUncertain} />
      <PostponedRoutesModal
        isOpen={dispatchAdmitted && isShowPostponedModalOpen}
        onClose={() => setIsShowPostponedModalOpen(false)}
        routes={pendingRoutes.filter(r => r.status === "postponed" &&
          (!archiveRouteFocus || r.id === archiveRouteFocus))}
        onRestore={async id => {
          const route = pendingRoutes.find(r => r.id === id);
          if (!route) return;
          if (route.assignmentContextRevision !== 1 || route.currentPeriodId != null) {
            openLifecycle(route, "RESUME");
            return;
          }
          // Explicitly frozen legacy rev1 route; never rebind a modern M02
          // session/period using the historical driver as a fresh assignment.
          const admitted = captureUiRead();
          try {
            await authenticatedFetch(`/dispatch/route/${id}/status`, {
              method: "PUT",
              body: JSON.stringify(route.sessionBound
                ? { status: "waiting" }
                : { status: "waiting", driverId: route.driverId }),
            });
            if (!admitted()) return;
            const fresh = await authenticatedFetch("/dispatch/active_routes", { cache: "no-store" });
            if (admitted() && Array.isArray(fresh)) setPendingRoutes(fresh);
          } catch (err: unknown) {
            if (admitted()) toast.error(getErrorMessage(err));
          }
        }}
        onCloseRoute={id => {
          const route = pendingRoutes.find(r => r.id === id);
          if (route) openLifecycle(route, "CLOSE");
        }}
      />
      <ZoneRecycleBinModal isOpen={dispatchAdmitted && isZoneRecycleBinOpen} onClose={() => setIsZoneRecycleBinOpen(false)} recycleSearchQuery={zoneRecycleSearchQuery} onRecycleSearchQueryChange={setZoneRecycleSearchQuery} filteredRecycleBin={filteredZoneRecycleBin} onRestoreZone={handleRestoreZone} />
      <ShopBulkImportModal
        key={actorScope ?? "no-actor"}
        actorScope={actorScope}
        session={session!}
        isOpen={dispatchAdmitted && grants.zoneManage && isBulkImportModalOpen}
        onClose={() => setIsBulkImportModalOpen(false)}
        zones={zones}
        existingShops={shops}
        onSuccess={fetchInitialData}
      />
      {dispatchAdmitted && confirmDialog.isOpen && (
        <Modal
          isOpen={confirmDialog.isOpen}
          onClose={() => setConfirmDialog({ ...confirmDialog, isOpen: false })}
          title={confirmDialog.title}
          footer={
            <div className="flex gap-2 w-full">
              <button onClick={() => setConfirmDialog({ ...confirmDialog, isOpen: false })} className="px-6 py-2 text-slate-500 font-bold hover:bg-slate-100 rounded-xl ">{zoneCopy("cancel")}</button>
              <button onClick={confirmDialog.onConfirm} className="flex-1 bg-[#1e87bb] text-white py-2 rounded-xl font-bold hover:bg-[#166a94]  shadow-lg">{zoneCopy("confirm")}</button>
            </div>
          }
        >
          <div className="space-y-4">
            <p className={`font-bold ${confirmDialog.message.includes('تنبيه') ? 'text-red-600 text-base leading-relaxed' : 'text-sm text-slate-600'}`}>
              {confirmDialog.message}
            </p>
          </div>
        </Modal>
      )}

      {dispatchAdmitted && duplicateWarning && (
        <Modal
          isOpen={Boolean(duplicateWarning)}
          onClose={() => clearDuplicateWarning()}
          title={shopFormText(i18n.language, "duplicateTitle")}
          footer={
            <div className="flex gap-2 w-full">
              <button onClick={() => clearDuplicateWarning()} className="px-6 py-2 text-slate-500 font-bold hover:bg-slate-100 rounded-xl ">{shopFormText(i18n.language, "cancel")}</button>
              <button onClick={confirmDuplicateShop} className="flex-1 bg-red-500 text-white py-2 rounded-xl font-bold hover:bg-red-600  shadow-lg">{shopFormText(i18n.language, "duplicateProceed")}</button>
            </div>
          }
        >
          <div className="space-y-4">
            <p className="text-sm text-slate-600">{shopFormText(i18n.language, "createDuplicate")}</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="bg-red-50 p-4 rounded-xl border border-red-200">
                <h4 className="text-sm font-bold text-red-700 mb-2 border-b border-red-200 pb-2">{shopFormText(i18n.language, "duplicateNew")}</h4>
                <p className="font-bold text-slate-800 text-sm">{duplicateWarning.payload.name}</p>
                <p className="text-xs text-slate-500 mt-1" dir="ltr">{duplicateWarning.payload.phone}</p>
              </div>
              <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200">
                <h4 className="text-sm font-bold text-emerald-700 mb-2 border-b border-emerald-200 pb-2">{shopFormText(i18n.language, "duplicateExisting")}</h4>
                <p className="font-bold text-slate-800 text-sm">{duplicateWarning.shopData.name}</p>
                <p className="text-xs text-slate-600 mt-1">{shopFormText(i18n.language, "duplicateOwner")}: {duplicateWarning.shopData.owner}</p>
                <p className="text-xs text-slate-600 mt-1">{shopFormText(i18n.language, "duplicateZone")}: <span className="font-bold text-[#1e87bb]">{duplicateWarning.shopData.zone_name}</span></p>
                <p className="text-xs text-slate-500 mt-1" dir="ltr">{duplicateWarning.shopData.phone}</p>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {dispatchAdmitted && unsavedTabPrompt && (
        <Modal
          isOpen={!!unsavedTabPrompt}
          onClose={() => setUnsavedTabPrompt(null)}
          title="⚠️ تعديلات غير محفوظة"
          footer={
            <div className="flex gap-2 w-full">
              <button onClick={() => setUnsavedTabPrompt(null)} className="px-4 py-2 text-slate-500 font-bold hover:bg-slate-100 rounded-xl ">إلغاء</button>
              <button
                onClick={async () => {
                  const discarded = await handleCancelReorder();
                  if (discarded) {
                    openDispatchTab(unsavedTabPrompt);
                    setUnsavedTabPrompt(null);
                  }
                }}
                className="flex-1 bg-red-50 text-red-600 border border-red-200 py-2 rounded-xl font-bold hover:bg-red-100 "
              >
                تجاهل وخروج
              </button>
              <button
                onClick={async () => {
                  const success = await handleSaveReorder();
                  if (success) {
                    openDispatchTab(unsavedTabPrompt);
                    setUnsavedTabPrompt(null);
                  }
                }}
                className="flex-1 bg-emerald-500 text-white py-2 rounded-xl font-bold hover:bg-emerald-600  shadow-lg"
              >
                حفظ وخروج
              </button>
            </div>
          }
        >
          <div className="space-y-4">
            <p className="text-sm text-slate-600 font-bold">لديك تعديلات على ترتيب المحلات لم تقم بحفظها. ماذا تريد أن تفعل قبل الانتقال؟</p>
          </div>
        </Modal>
      )}

      {dispatchAdmitted && restorePromptShop && (
        <Modal
          isOpen={!!restorePromptShop}
          onClose={() => setRestorePromptShop(null)}
          title="⚠️ المنطقة مؤرشفة"
          footer={
            <div className="flex gap-2 w-full">
              <button onClick={() => setRestorePromptShop(null)} className="px-4 py-2 text-slate-500 font-bold hover:bg-slate-100 rounded-xl ">إلغاء</button>
              <button
                onClick={() => {
                  setRestorePromptShop(null);
                  setSelectedShopIds([restorePromptShop.id]);
                  setIsBulkTransferModalOpen(true);
                }}
                className="flex-1 bg-[#1e87bb] text-white py-2 rounded-xl font-bold hover:bg-[#156a94] "
                title="نقل المحل لمنطقة أخرى نشطة قبل تفعيله"
              >
                نقل لمنطقة نشطة 🔄
              </button>
              <button
                onClick={async () => {
                  try {
                    await authenticatedFetch(
                      `/dispatch/zones/${restorePromptShop.zoneId}/restore`,
                      {
                        method: "PUT",
                        body: JSON.stringify({
                          mode: "zone_only",
                        }),
                      }
                    );

                    await authenticatedFetch("/dispatch/shops/bulk_update", {
                      method: "PUT",
                      body: JSON.stringify([
                        {
                          id: restorePromptShop.id,
                          archived: false,
                        },
                      ]),
                    });
                    setShops(prev => prev.map(s => s.id === restorePromptShop.id ? { ...s, archived: false } : s));
                    setRestorePromptShop(null);
                    toast.success("تم استعادة المنطقة والمحل بنجاح ✅");
                  } catch (e: unknown) { toast.error("خطأ: " + getErrorMessage(e)); }
                }}
                className="flex-1 bg-emerald-500 text-white py-2 rounded-xl font-bold hover:bg-emerald-600 "
              >
                استعادة المنطقة والمحل ♻️
              </button>
            </div>
          }
        >
          <div className="space-y-3">
            <p className="text-sm font-bold text-slate-700">
              المحل <span className="text-[#1e87bb]">({restorePromptShop.name})</span> كان مسجلاً في منطقة تم أرشفتها لاحقاً.
            </p>
            <p className="text-xs text-slate-500">لا يمكن استعادة المحل إلى العدم. يرجى اختيار الإجراء المناسب:</p>
          </div>
        </Modal>
      )}

      {/* +++ مودال أرشفة المنطقة بمسح شامل (سوبر أدمن) +++ */}
      <Modal
        isOpen={dispatchAdmitted && grants.zoneManage && isSuicideModalOpen}
        onClose={()=>{
          if (zoneArchiveBusy || zoneArchiveUncertain) return;
          setIsSuicideModalOpen(false);setConfirmName("");setZoneToKill(null);
        }}
        title={zoneCopy("zoneArchiveTitle",{name:zoneToKill?.name||""})}
        footer={<div className="flex w-full flex-wrap gap-2" dir={i18n.dir()}>
          <button type="button" disabled={zoneArchiveBusy || zoneArchiveUncertain}
            onClick={()=>{setIsSuicideModalOpen(false);setConfirmName("");setZoneToKill(null);}}
            className="min-h-11 rounded-xl border px-4 py-2 font-bold text-slate-600 focus-visible:ring-2 disabled:opacity-40">
            {zoneCopy("cancel")}
          </button>
          <button type="button" disabled={zoneArchiveBusy || confirmName!==zoneToKill?.name}
            onClick={async ()=>{
              if (!zoneToKill || zoneArchiveFlightRef.current || !grants.zoneManage) return;
              const target=zoneToKill;
              const admitted=captureUiRead();
              zoneArchiveFlightRef.current=true;
              setZoneArchiveBusy(true);
              try {
                if (!zoneArchiveUncertain) {
                  await authenticatedFetch("/dispatch/zones/"+target.id,{method:"DELETE"});
                }
                const archived=await authenticatedFetch("/dispatch/zones/archived") as ArchivedZonePayload[];
                if (!admitted()) return;
                if (!Array.isArray(archived) || !archived.some(z=>String(z.id)===target.id)) {
                  setZoneArchiveUncertain(true);
                  toast.error(zoneCopy("zoneArchiveUnknown"));
                  return;
                }
                setZones(prev=>prev.filter(z=>z.id!==target.id));
                setArchivedZones(prev=>sortZones([...prev.filter(row=>row.id!==target.id),target]));
                setZoneArchiveUncertain(false);
                setIsSuicideModalOpen(false);setConfirmName("");setZoneToKill(null);
                void fetchInitialData();
                toast.success(zoneCopy("zoneArchiveDone",{name:target.name}));
              } catch(error:unknown) {
                if (admitted()) {
                  if (isAmbiguousRequestError(error) || zoneArchiveUncertain) {
                    setZoneArchiveUncertain(true);
                    toast.error(zoneCopy("zoneArchiveUnknown"));
                  } else {
                    toast.error(zoneCopy("zoneArchiveFailed",{
                      reason:apiErrorMessage(error,zoneCopy("permissionDenied")),
                    }));
                  }
                }
              } finally {
                zoneArchiveFlightRef.current=false;
                if (admitted()) setZoneArchiveBusy(false);
              }
            }}
            className="min-h-11 flex-1 rounded-xl bg-red-600 px-4 py-2 font-bold text-white hover:bg-red-700 focus-visible:ring-2 disabled:opacity-40">
            {zoneArchiveUncertain?zoneCopy("zoneArchiveVerify"):zoneArchiveBusy?zoneCopy("zoneVerifying"):zoneCopy("zoneArchiveDo")}
          </button>
        </div>}>
        <div className="space-y-4" dir={i18n.dir()}>
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-900" role="alert">
            {zoneCopy("zoneArchiveWarning")}
          </p>
          <label className="block space-y-2">
            <span className="block text-xs text-slate-700">
              {zoneCopy("zoneArchiveConfirm",{name:zoneToKill?.name||""})}
            </span>
            <input value={confirmName} onChange={event=>setConfirmName(event.target.value)}
              disabled={zoneArchiveBusy || zoneArchiveUncertain}
              placeholder={zoneCopy("zoneArchivePlaceholder")}
              aria-label={zoneCopy("zoneArchiveConfirm",{name:zoneToKill?.name||""})}
              className="w-full rounded-xl border-2 border-red-100 p-3 text-center font-bold text-slate-800 focus-visible:border-red-600 focus-visible:outline-none disabled:opacity-40"/>
          </label>
          {zoneArchiveUncertain && <p className="text-sm text-amber-900" role="status">
            {zoneCopy("zoneArchiveUnknown")}
          </p>}
        </div>
      </Modal>
    </div>
  );
}
