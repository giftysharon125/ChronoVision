from fastapi import APIRouter, HTTPException, Depends
from typing import List, Dict, Any
import json
import sqlite3

from backend.database.database import get_db_connection
from backend.models.schemas import (
    CameraBase, CameraCreate, CameraUpdateOffset,
    VideoBase, VideoCreate, EventBase,
    DashboardStats, InvestigationQuery, InvestigationResponse
)
from backend.services.clock_sync import correct_timestamp
from backend.services.timeline import sort_timeline_chronological, identify_timeline_gaps
from backend.services.investigation import run_investigation

router = APIRouter(prefix="/api", tags=["forensic"])

def row_to_dict(cursor_row):
    d = dict(cursor_row)
    if "bbox" in d and isinstance(d["bbox"], str):
        try:
            d["bbox"] = json.loads(d["bbox"])
        except Exception:
            d["bbox"] = [0, 0, 0, 0]
    return d

@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "ChronoVision Forensic Core API",
        "version": "1.0.0",
        "vision_models": ["YOLOv8n", "ByteTrack"],
        "clock_sync": "Active"
    }

@router.get("/dashboard/stats", response_model=DashboardStats)
def get_dashboard_stats():
    conn = get_db_connection()
    c = conn.cursor()

    c.execute("SELECT COUNT(*) FROM videos")
    total_videos = c.fetchone()[0]

    c.execute("SELECT COUNT(*) FROM cameras")
    total_cameras = c.fetchone()[0]

    c.execute("SELECT COUNT(DISTINCT entity_id) FROM events")
    total_detected_people = c.fetchone()[0]

    c.execute("SELECT COUNT(*) FROM events")
    total_events = c.fetchone()[0]

    c.execute("SELECT * FROM events ORDER BY corrected_time DESC LIMIT 4")
    recent_rows = [row_to_dict(r) for r in c.fetchall()]

    conn.close()

    return DashboardStats(
        total_videos=total_videos,
        total_cameras=total_cameras,
        total_detected_people=total_detected_people,
        total_events=total_events,
        sync_status=f"Synchronized ({total_cameras} Cameras Calibrated)",
        recent_activity=recent_rows
    )

@router.get("/cameras", response_model=List[CameraBase])
def list_cameras():
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM cameras ORDER BY id ASC")
    rows = [dict(r) for r in c.fetchall()]
    conn.close()
    return rows

@router.post("/cameras", response_model=CameraBase)
def create_camera(payload: CameraCreate):
    conn = get_db_connection()
    c = conn.cursor()
    try:
        c.execute("""
            INSERT INTO cameras (id, name, location, resolution, status, clock_offset_sec, recorded_start)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (payload.id, payload.name, payload.location, payload.resolution, payload.status, payload.clock_offset_sec, payload.recorded_start))
        conn.commit()
    except sqlite3.IntegrityError:
        conn.close()
        raise HTTPException(status_code=400, detail=f"Camera with ID '{payload.id}' already exists")
    conn.close()
    return payload

@router.patch("/cameras/{camera_id}/offset")
def update_camera_offset(camera_id: str, payload: CameraUpdateOffset):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM cameras WHERE id = ?", (camera_id,))
    cam = c.fetchone()
    if not cam:
        conn.close()
        raise HTTPException(status_code=404, detail="Camera not found")

    new_offset = payload.clock_offset_sec
    c.execute("UPDATE cameras SET clock_offset_sec = ? WHERE id = ?", (new_offset, camera_id))
    c.execute("UPDATE videos SET simulated_offset_sec = ? WHERE assigned_camera = ?", (new_offset, camera_id))

    # Recalculate event timestamps from this camera
    c.execute("SELECT id, recorded_time FROM events WHERE camera = ?", (camera_id,))
    events_to_update = c.fetchall()

    for evt in events_to_update:
        evt_id = evt["id"]
        rec_time = evt["recorded_time"]
        new_corr = correct_timestamp(rec_time, new_offset)
        c.execute("UPDATE events SET corrected_time = ? WHERE id = ?", (new_corr, evt_id))

    conn.commit()
    conn.close()

    return {
        "status": "success",
        "camera_id": camera_id,
        "new_offset_sec": new_offset,
        "events_recalculated": len(events_to_update)
    }

@router.get("/videos", response_model=List[VideoBase])
def list_videos():
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM videos ORDER BY id DESC")
    rows = [dict(r) for r in c.fetchall()]
    conn.close()
    return rows

@router.get("/events", response_model=List[EventBase])
def list_events():
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM events")
    rows = [row_to_dict(r) for r in c.fetchall()]
    conn.close()
    return sort_timeline_chronological(rows)

@router.get("/timeline/gaps")
def get_timeline_gaps(threshold_sec: float = 60.0):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM events")
    rows = [row_to_dict(r) for r in c.fetchall()]
    conn.close()
    return identify_timeline_gaps(rows, threshold_sec)

@router.post("/investigate/query", response_model=InvestigationResponse)
async def query_investigation(payload: InvestigationQuery):
    conn = get_db_connection()
    c = conn.cursor()

    c.execute("SELECT * FROM events")
    events = [row_to_dict(r) for r in c.fetchall()]

    c.execute("SELECT * FROM cameras")
    cameras = [dict(r) for r in c.fetchall()]

    conn.close()

    result = await run_investigation(payload.query, events, cameras)
    return InvestigationResponse(
        query=result["query"],
        reply=result["reply"],
        cited_events=result["cited_events"],
        engine_used=result["engine_used"]
    )
