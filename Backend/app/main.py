from fastapi import FastAPI

from app.db.database import (
    Base,
    engine
)

from app.api.products import router

from app.tasks.refresh_data import (
    start_scheduler
)

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Spring Street Assignment"
)

app.include_router(router)

start_scheduler()