from fastapi import APIRouter, HTTPException
from services.homogenization_service import homogenize_data
from schemas.station_schema import HomogenizeRequest
from services.history_service import save_history
from utils.serialization import serialize_datetime

router = APIRouter()

@router.post("/homogenize")
async def homogenize(data: HomogenizeRequest):

    try:
        records = [record.dict() for record in data.records]
        result = homogenize_data(records=records, variables=data.variables)
        serialized_result = serialize_datetime(result)

        save_history(serialized_result)

        return{"data": serialized_result}
    
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))
