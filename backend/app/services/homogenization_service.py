from datetime import datetime, timedelta

def generate_5min_intervals(records):

    start = min(r["datetime"] for r in records)
    end = max(r["datetime"] for r in records)

    start = start.replace(minute=(start.minute // 5) * 5, second=0, microsecond=0)

    intervals = []

    current = start

    while current <= end:
        intervals.append(current)
        current += timedelta(minutes=5)
    
    return intervals

# Encuentra el registro más cercano anterior a un tiempo objetivo
def find_previus_record(target_time, records):

    previus = None

    for record in records:
        if record["datetime"] < target_time:
            if previus is None or record["datetime"] > previus["datetime"]:
                previus = record
    
    return previus

# Encuentra el registro más cercano posterior a un tiempo objetivo
def find_next_record(target_time, records):

    next_record = None

    for record in records:

        if record["datetime"] > target_time:
            if next_record is None or record["datetime"] < next_record["datetime"]:
                next_record = record

    return next_record