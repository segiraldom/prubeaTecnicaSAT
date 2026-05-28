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