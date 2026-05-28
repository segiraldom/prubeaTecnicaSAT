from sqlalchemy import Column, Integer, JSON, DateTime
from datetime import datetime

from database.connection import Base

class History(Base):
    __tablename__ = "history"

    id = Column(Integer, primary_key=True, index=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)

    result = Column(JSON)