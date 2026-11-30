from datetime import datetime, timedelta

def correct_timestamp(recorded_iso: str, offset_sec: float) -> str:
    """
    Applies non-destructive forensic clock offset calculation:
    Corrected Time = Recorded Time - Clock Offset
    """
    # Normalize separators
    clean_iso = recorded_iso.replace(' ', 'T')
    try:
        # Check if microseconds are present
        if '.' in clean_iso:
            dt = datetime.fromisoformat(clean_iso)
        else:
            dt = datetime.fromisoformat(clean_iso)
    except Exception:
        # Fallback format
        dt = datetime.strptime(clean_iso[:19], "%Y-%m-%dT%H:%M:%S")

    # Corrected Time = Recorded Time - Clock Offset
    corrected_dt = dt - timedelta(seconds=offset_sec)
    return corrected_dt.isoformat()

def calculate_time_delta_seconds(t1_iso: str, t2_iso: str) -> float:
    """
    Computes absolute elapsed seconds between two timestamps
    """
    dt1 = datetime.fromisoformat(t1_iso.replace(' ', 'T'))
    dt2 = datetime.fromisoformat(t2_iso.replace(' ', 'T'))
    return (dt2 - dt1).total_seconds()
