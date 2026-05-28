from fastapi import APIRouter
from services.homogenization_service import homogenize_data
from schemas.station_schema import HomogenizeRequest

router = APIRouter()

@router.post("/homogenize")
async def homogenize(data: HomogenizeRequest):

    result = homogenize_data(records=data.records, variables=data.variables)

    return result