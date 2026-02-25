from datetime import datetime
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import Event, User
from ..schemas import EventCreate, EventOut
from .auth import get_current_user

router = APIRouter(prefix="/events", tags=["events"])


@router.post("", response_model=EventOut, status_code=201)
def create_event(
    data: EventCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    
    event = Event(
        device_id=data.device_id,
        event_type=data.event_type,
        ip_address=data.ip_address,
        severity=data.severity,
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    return event


@router.get("", response_model=list[EventOut])
def list_events(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),

    device_id: int | None = Query(None),
    event_type: str | None = Query(None),

    severity: int | None = Query(None, ge=1, le=5),

    from_: datetime | None = Query(None, alias="from"),
    to: datetime | None = Query(None),

    min_severity: int | None = Query(None, ge=1, le=5),
):
    q = (
        db.query(Event)
        .join(Event.device)
        .filter(Event.device.has(user_id=current_user.id))
    )

    if device_id is not None:
        q = q.filter(Event.device_id == device_id)
    if event_type is not None:
        q = q.filter(Event.event_type == event_type)

    if severity is not None:
        q = q.filter(Event.severity == severity)
    elif min_severity is not None:
        q = q.filter(Event.severity >= min_severity)

    if from_ is not None:
        q = q.filter(Event.event_time >= from_)
    if to is not None:
        q = q.filter(Event.event_time <= to)

    return q.order_by(Event.event_time.desc()).limit(200).all()