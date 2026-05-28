from fastapi import FastAPI

from routes.homogenize import router as homogenize_router
from routes.history import router as history_router

app = FastAPI()

app.include_router(homogenize_router)
app.include_router(history_router)