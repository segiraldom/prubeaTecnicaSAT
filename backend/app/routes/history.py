from fastapi import APIRouter
from services.history_service import get_history

router = APIRouter()

@router.get("/history")
async def get_history():
    
    history_data = get_history()

    return history_data