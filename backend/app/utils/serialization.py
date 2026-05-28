from datetime import datetime

# Función para serializar objetos datetime a formato ISO 8601
def serialize_datetime(date):

    serialized = []

    for record in date:

        new_redord = {}

        for key, value in record.items():

            if isinstance(value, datetime):
                new_redord[key] = value.isoformat()
            else:
                new_redord[key] = value
        
        serialized.append(new_redord)
    
    return serialized