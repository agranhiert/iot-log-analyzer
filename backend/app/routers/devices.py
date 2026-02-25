from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import Device, User
from ..schemas import DeviceCreate, DeviceOut
from .auth import get_current_user

router = APIRouter(prefix="/devices", tags=["devices"])

@router.post("", response_model=DeviceOut, status_code=201)
def create_device(
    data: DeviceCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    device = Device(
        user_id=current_user.id,
        name=data.name,
        device_type=data.device_type,
    )
    db.add(device)
    db.commit()
    db.refresh(device)
    return device

@router.get("", response_model=list[DeviceOut])
def list_devices(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return db.query(Device).filter(Device.user_id == current_user.id).all()