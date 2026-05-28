from fastapi import APIRouter

router = APIRouter()

@router.post("/homogenize")
async def homogenize(data: dict):

    result = {}

    return result