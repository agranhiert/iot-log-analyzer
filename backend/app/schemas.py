from pydantic import BaseModel, EmailStr, Field
from datetime import datetime

# -------- Auth --------
class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6, max_length=72)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class UserOut(BaseModel):
    id: int
    email: EmailStr

    class Config:
        from_attributes = True


# -------- Devices --------
class DeviceCreate(BaseModel):
    name: str
    device_type: str

class DeviceOut(BaseModel):
    id: int
    user_id: int
    name: str
    device_type: str
    created_at: datetime

    class Config:
        from_attributes = True


# -------- Events --------
class EventCreate(BaseModel):
    device_id: int
    event_type: str
    ip_address: str
    severity: int  # 1..5

class EventOut(BaseModel):
    id: int
    device_id: int
    event_time: datetime
    event_type: str
    ip_address: str
    severity: int

    class Config:
        from_attributes = True