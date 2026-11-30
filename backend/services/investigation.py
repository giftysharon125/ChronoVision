import httpx
from typing import List, Dict, Any, Tuple
import json

OLLAMA_URL = "http://localhost:11434/api/generate"

async def check_ollama_available() -> bool:
    try:
        async with httpx.AsyncClient(timeout=1.5) as client:
            resp = await client.get("http://localhost:11434/api/tags")
            return resp.status_code == 200
    except Exception:
        return False

def rule_based_investigation(query: str, events: List[Dict[str, Any]], cameras: List[Dict[str, Any]]) -> Tuple[str, List[Dict[str, Any]]]:
    q = query.lower()
    cited = []

    # Chronological sequence query
    if any(k in q for k in ["sequence", "chronological", "timeline", "order", "what happened"]):
        sorted_evts = sorted(events, key=lambda x: x["corrected_time"])
        lines = [f"Chronological forensic reconstruction of events:"]
        for idx, e in enumerate(sorted_evts, 1):
            time_part = e["corrected_time"].split('T')[-1]
            lines.append(f"{idx}. [{time_part}] {e['entity_id']} was detected by {e['camera']} in '{e['zone']}' ({e['type']}, Confidence: {int(e['confidence']*100)}%).")
        reply = "\n\n".join(lines)
        cited = sorted_evts
        return reply, cited

    # Lobby / Entrance queries
    if any(k in q for k in ["lobby", "entrance", "turnstile", "front door"]):
        matches = [e for e in events if "lobby" in e["zone"].lower() or "entrance" in e["zone"].lower() or e["camera"] == "CAM-01"]
        if matches:
            lines = [f"Found {len(matches)} event(s) recorded in the lobby / entrance area:"]
            for e in matches:
                time_part = e["corrected_time"].split('T')[-1]
                lines.append(f"• [{time_part}] {e['entity_id']} recorded at {e['zone']} by {e['camera']} ({int(e['confidence']*100)}% confidence).")
            reply = "\n\n".join(lines)
            cited = matches
        else:
            reply = "No verified detections or movements were recorded in the lobby entrance area in the ingested footage."
        return reply, cited

    # Door / corridor queries
    if any(k in q for k in ["door", "corridor", "hallway", "office"]):
        matches = [e for e in events if "door" in e["zone"].lower() or "corridor" in e["zone"].lower() or "office" in e["zone"].lower() or e["camera"] == "CAM-02"]
        if matches:
            lines = [f"Found {len(matches)} detection(s) near doors / corridors:"]
            for e in matches:
                time_part = e["corrected_time"].split('T')[-1]
                rec_part = e["recorded_time"].split('T')[-1]
                lines.append(f"• [{time_part}] (Recorded: {rec_part}) {e['entity_id']} appeared near '{e['zone']}' on camera {e['camera']}.")
            reply = "\n\n".join(lines)
            cited = matches
        else:
            reply = "No person was detected near any monitored door or corridor within the current timeline window."
        return reply, cited

    # Entity specific query
    for entity in set(e["entity_id"].lower() for e in events):
        if entity in q:
            matches = [e for e in events if e["entity_id"].lower() == entity]
            lines = [f"Movement trajectory for {matches[0]['entity_id']} across cameras:"]
            for idx, e in enumerate(matches, 1):
                time_part = e["corrected_time"].split('T')[-1]
                lines.append(f"Stage {idx}: {e['camera']} ({e['zone']}) at {time_part} -> '{e['type']}' [Confidence: {int(e['confidence']*100)}%]")
            reply = "\n\n".join(lines)
            cited = matches
            return reply, cited

    # Camera specific query
    for cam in cameras:
        if cam["id"].lower() in q:
            matches = [e for e in events if e["camera"].lower() == cam["id"].lower()]
            if matches:
                lines = [f"Camera {cam['id']} ({cam['name']}) recorded {len(matches)} event(s):"]
                for e in matches:
                    time_part = e["corrected_time"].split('T')[-1]
                    lines.append(f"• [{time_part}] {e['entity_id']} - {e['type']} in {e['zone']}")
                reply = "\n\n".join(lines)
                cited = matches
            else:
                reply = f"Camera {cam['id']} recorded no person detections in the active surveillance window."
            return reply, cited

    # Default strict forensic reply
    reply = "The current reconciled surveillance timeline does not contain verified forensic evidence to answer this query. To prevent evidence contamination, answers are strictly limited to stored camera detections."
    return reply, cited

async def run_investigation(query: str, events: List[Dict[str, Any]], cameras: List[Dict[str, Any]]) -> Dict[str, Any]:
    ollama_ready = await check_ollama_available()
    
    if ollama_ready:
        # Prompt Ollama with strict grounded context
        events_context = json.dumps([
            {
                "id": e["id"],
                "entity": e["entity_id"],
                "camera": e["camera"],
                "reconciled_time": e["corrected_time"],
                "type": e["type"],
                "zone": e["zone"],
                "confidence": e["confidence"]
            } for e in events
        ], indent=2)

        system_prompt = f"""You are ChronoVision Forensic AI, a digital video forensic investigation assistant.
Answer the investigator's question using ONLY the provided verified timeline events.
DO NOT extrapolate, guess, or invent events.
If the provided events do not answer the question, state: "The available forensic timeline contains no evidence regarding this query."

VERIFIED TIMELINE EVENTS:
{events_context}
"""
        payload = {
            "model": "llama3:latest",
            "prompt": f"{system_prompt}\n\nInvestigator Question: {query}\n\nAnswer:",
            "stream": False
        }
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                res = await client.post(OLLAMA_URL, json=payload)
                if res.status_code == 200:
                    data = res.json()
                    reply_text = data.get("response", "").strip()
                    # Determine cited events
                    cited = [e for e in events if e["camera"] in reply_text or e["entity_id"] in reply_text]
                    return {
                        "query": query,
                        "reply": reply_text,
                        "cited_events": cited or events[:2],
                        "engine_used": "ollama_llama3"
                    }
        except Exception:
            pass # Fallback to deterministic rule-based

    # Deterministic rule-based fallback
    reply, cited = rule_based_investigation(query, events, cameras)
    return {
        "query": query,
        "reply": reply,
        "cited_events": cited,
        "engine_used": "rule_based_engine"
    }
