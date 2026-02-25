import time
from fastapi import FastAPI
from sqlalchemy import text
from .database import engine, Base
from . import models  
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title="IoT Log Analyzer")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from .routers.devices import router as devices_router
from .routers.events import router as events_router

app.include_router(devices_router)
app.include_router(events_router)

from .routers.auth import router as auth_router
app.include_router(auth_router)

@app.on_event("startup")
def on_startup():
    for _ in range(30):
        try:
            with engine.connect() as conn:
                conn.execute(text("SELECT 1"))
            break
        except Exception:
            time.sleep(1)

    Base.metadata.create_all(bind=engine)

@app.get("/health")
def health():
    return {"ok": True}
