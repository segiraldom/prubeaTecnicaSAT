from pydantic import BaseModel
from datetime import datetime
from typing import List

class StationData(BaseModel):
    datetime: datetime
    temp: float | str
    vel_viento: float | str
    dir_viento: float | str
    presion: float | str
    humedad: float | str
    ppt_cincom: float | str
    rad_solar: float | str
    evt_cincom: float | str

class HomogenizationRequest(BaseModel):

    records: List[StationRecord]

    variables: List[str]