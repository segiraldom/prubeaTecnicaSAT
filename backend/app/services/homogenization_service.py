from datetime import datetime, timedelta

NON_INTERPOLABLE_VARIABLES = ["dir_rosa"]

def generate_5min_intervals(records):

    start = min(r["datetime"] for r in records)
    end = max(r["datetime"] for r in records)

    start = start.replace(minute=(start.minute // 5) * 5, second=0, microsecond=0)

    end = end.replace(second=0, microsecond=0)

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

# Calcula la diferencia en minutos entre dos fechas
def minutes_difference(date1, date2):
    return abs((date1 - date2).total_seconds()/60)

# Interpola el valor de una variable en un tiempo objetivo usando dos registros conocidos
def interpolate(target_time, prev_record, next_record, variable):

    t = target_time.timestamp()
    t1 = prev_record["datetime"].timestamp()
    t2 = next_record["datetime"].timestamp()

    v1 = prev_record[variable]
    v2 = next_record[variable]

    if v1 == "ND" or v2 == "ND":
        return "ND"

    result = v1 + ((t - t1) / (t2 - t1)) * (v2 - v1)

    return round(result, 2)

# Aplica las reglas de homogenización para un tiempo objetivo dado dos registros conocidos
def apply_rules(target_time, prev_record, next_record, variable):

    if variable in NON_INTERPOLABLE_VARIABLES:
        if prev_record:
            return prev_record[variable,"ND"]
        return "ND"

    prev_diff = (minutes_difference(target_time, prev_record["datetime"]) if next_record else 999)

    next_diff = (minutes_difference(target_time, next_record["datetime"]) if next_record else 999)

    if prev_diff < 5 and next_diff < 5:
        return interpolate(target_time, prev_record, next_record, variable)
    
    if prev_diff < 2.5 and next_diff > 5:
        return prev_record[variable]
    
    if prev_diff > 5 and next_diff < 2.5:
        return next_record[variable]
    
    return "ND"

def homegenize_data(records, variables):
    
    records = sorted(records, key=lambda r: r["datetime"])

    results = []

    intervals = generate_5min_intervals(records)

    for target_time in intervals:

        prev_record = find_previus_record(target_time, records)
        next_record = find_next_record(target_time, records)

        new_record = {"datetime": target_time}

        for variable in variables:
            
            value = apply_rules(target_time, prev_record, next_record, variable)

            new_record[variable] = value

        results.append(new_record)
    
    return results