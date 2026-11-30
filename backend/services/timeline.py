from typing import List, Dict, Any
from datetime import datetime

def sort_timeline_chronological(events: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """
    Sorts events strictly by reconciled/corrected wall-clock time.
    Preserves all original surveillance metadata without modification.
    """
    def parse_time(e):
        t_str = e["corrected_time"].replace(' ', 'T')
        try:
            return datetime.fromisoformat(t_str)
        except Exception:
            return datetime.strptime(t_str[:19], "%Y-%m-%dT%H:%M:%S")

    return sorted(events, key=parse_time)

def identify_timeline_gaps(events: List[Dict[str, Any]], gap_threshold_sec: float = 60.0) -> List[Dict[str, Any]]:
    """
    Detects unmonitored surveillance intervals between consecutive events.
    Never invents events for missing footage.
    """
    sorted_events = sort_timeline_chronological(events)
    gaps = []
    
    for i in range(len(sorted_events) - 1):
        t1 = datetime.fromisoformat(sorted_events[i]["corrected_time"].replace(' ', 'T'))
        t2 = datetime.fromisoformat(sorted_events[i + 1]["corrected_time"].replace(' ', 'T'))
        delta = (t2 - t1).total_seconds()
        
        if delta > gap_threshold_sec:
            gaps.append({
                "after_event": sorted_events[i]["id"],
                "before_event": sorted_events[i + 1]["id"],
                "gap_duration_sec": delta,
                "start_time": sorted_events[i]["corrected_time"],
                "end_time": sorted_events[i + 1]["corrected_time"]
            })
            
    return gaps
