from fastapi import FastAPI

from routes.homogenize import router as homogenize_router
from routes.history import router as history_router

from database.connection import Base, engine
from models.history_model import History

app = FastAPI(title="Homogenization API", description="API para homogenización de datos y gestión de historial")

Base.metadata.create_all(bind=engine)

app.include_router(homogenize_router)
app.include_router(history_router)