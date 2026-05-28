from database.connection import SessionLocal
from models.history_model import History

# Servicio para manejar el historial de resultados de homogenización
def save_history(data):

    db = SessionLocal()

    history = History(result=data)

    db.add(history)

    db.commit()

    db.refresh(history)

    db.close()

    return history

# Servicio para obtener el historial de resultados de homogenización
def get_history():

    db = SessionLocal()

    history = db.query(History).all()

    db.close()

    return history