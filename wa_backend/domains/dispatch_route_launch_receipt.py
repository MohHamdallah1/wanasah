"""D07: durable identity and immutable result of one Dispatch route-launch intent.

Owns only the operation receipt/lookup. Existing route creation, published
commercial locks, stock movements and Visits stay in the canonical Dispatch
transaction and are not reimplemented. A receipt is committed with that route,
never inferred from matching Zone/Driver/Vehicle or a successful GET of routes.
Legacy no-request_id launches deliberately keep their old non-idempotent behavior.
"""
from __future__ import annotations

from hashlib import sha256
import json
from typing import Any
from uuid import UUID

from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from dispatch_access import require_location, require_route, require_vehicle
from domains.authorization.backoffice_access import BackofficeCapabilityAccess
from models import OperationIdempotency
from schemas import DispatchRouteRequest
from services import begin_idempotent_operation, complete_idempotent_operation

ROUTE_LAUNCH_OPERATION = "DISPATCH_ROUTE_LAUNCH_V1"


def route_launch_request_hash(payload: DispatchRouteRequest) -> str:
    """Canonical Pydantic-parsed business intent, excluding its stable UUID."""
    document = payload.model_dump(mode="json", exclude={"request_id"})
    return sha256(json.dumps(
        document, sort_keys=True, ensure_ascii=False, separators=(",", ":"),
    ).encode("utf-8")).hexdigest()


async def begin_route_launch(
    db: AsyncSession, *, company_id: int, actor_id: int,
    payload: DispatchRouteRequest,
) -> tuple[OperationIdempotency | None, dict[str, Any] | None]:
    """Before any route/stock/Visit mutation, lock this company's UUID.

    Concurrent same UUID submissions wait on the existing canonical advisory
    and unique operation identity. Later identical calls replay the committed
    response, never re-enter the mutable stock or commercial preflight.
    """
    if payload.request_id is None:
        return None, None
    request_id = str(payload.request_id)
    record, original = await begin_idempotent_operation(
        db, company_id=company_id, actor_id=actor_id,
        operation=ROUTE_LAUNCH_OPERATION,
        request_id=request_id,
        request_hash=route_launch_request_hash(payload),
    )
    if original is not None and original.get("state") != "REJECTED":
        if (
            original.get("request_id") != request_id
            or original.get("state") != "COMMITTED"
            or type(original.get("route_id")) is not int
            or original["route_id"] <= 0
            or not isinstance(original.get("commercial_context"), dict)
        ):
            raise RuntimeError("D07 original route receipt is inconsistent")
    return record, original


def complete_route_launch(
    record: OperationIdempotency | None,
    *, payload: DispatchRouteRequest, response: dict[str, Any],
) -> dict[str, Any]:
    """Finish the immutable receipt INSIDE the route+visits+inventory TX."""
    if record is None:
        return response
    result = {
        **response,
        "request_id": str(payload.request_id),
        "state": "COMMITTED",
    }
    complete_idempotent_operation(record, result)
    return result


def complete_route_launch_rejection(
    record: OperationIdempotency, *, payload: DispatchRouteRequest,
    access: BackofficeCapabilityAccess, status: int, detail: dict[str, Any],
) -> dict[str, Any]:
    """Persist the terminal result under the original UUID lock after rollback."""
    response = {
        "state": "REJECTED", "request_id": str(payload.request_id),
        "source_location_id": payload.source_location_id, "vehicle_id": payload.vehicle_id,
        "principal_id": access.subject.principal_id,
        "backoffice_user_id": access.subject.backoffice_user_id,
        "status": status, "error": detail,
    }
    complete_idempotent_operation(record, response)
    return response


async def route_launch_readback(
    response: dict[str, Any], *, key: str, access: BackofficeCapabilityAccess,
) -> dict[str, Any]:
    if response.get("request_id") == key and response.get("state") == "REJECTED":
        if (
            response.get("principal_id") != access.subject.principal_id
            or response.get("backoffice_user_id") != access.subject.backoffice_user_id
        ):
            raise HTTPException(status_code=403, detail="Authorization denied.")
        await require_location(access, "dispatch.execute", response["source_location_id"])
        await require_vehicle(access, "dispatch.execute", response["vehicle_id"])
        public = {k: v for k, v in response.items() if k not in {"principal_id", "backoffice_user_id"}}
        return {"request_id": key, "state": "REJECTED", "response": public}

    if (
        response.get("request_id") == key and response.get("state") == "COMMITTED"
        and type(response.get("route_id")) is int and response["route_id"] > 0
        and isinstance(response.get("commercial_context"), dict)
    ):
        await require_route(access, "dispatch.execute", response["route_id"])
        return {"request_id": key, "state": "COMMITTED", "response": response}
    return {"request_id": key, "state": "UNKNOWN"}


async def read_route_launch_receipt(
    db: AsyncSession, *, access: BackofficeCapabilityAccess, actor_id: int,
    request_id: UUID,
) -> dict[str, Any]:
    """Read only; authenticated same creator and current route authority required.

    A missing, rolled-back, in-flight or expired key is UNKNOWN (never guessed).
    No new route/stock/money/Visit is written by this lookup. Revoked or
    location-reassigned route access fails closed even for the original actor.
    """
    key = str(request_id)
    record = await db.scalar(
        select(OperationIdempotency).where(
            OperationIdempotency.company_id == access.company_id,
            OperationIdempotency.created_by == actor_id,
            OperationIdempotency.operation == ROUTE_LAUNCH_OPERATION,
            OperationIdempotency.request_id == key,
        )
    )
    if (
        record is None
        or str(record.state or "").upper() != "COMMITTED"
        or record.completed_at is None
        or not isinstance(record.response_json, dict)
    ):
        return {"request_id": key, "state": "UNKNOWN"}

    return await route_launch_readback(dict(record.response_json), key=key, access=access)
