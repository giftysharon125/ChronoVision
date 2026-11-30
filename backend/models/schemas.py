from pydantic import BaseModel, Field
from typing import List, Optional, Any

class CameraBase(BaseModel):
    id: str = Field(..., description="Unique camera ID (e.g. CAM-01)")
    name: str = Field(..., description="Camera label / location name")
    location: str = Field(..., description="Physical deployment sector")
    resolution: str = Field("1080p", description="Sensor resolution")
    status: str = Field("Online", description="Online / Idle / Offline")
    clock_offset_sec: float = Field(0.0, description="Clock drift in seconds (positive=fast, negative=slow)")
    recorded_start: Optional[str] = Field(None, description="Nominal recorded start timestamp")

class CameraCreate(CameraBase):
    pass

class CameraUpdateOffset(BaseModel):
    clock_offset_sec: float = Field(..., description="Calibrated offset in seconds")

class VideoBase(BaseModel):
    id: str
    name: str
    size: str
    duration: str
    fps: float
    assigned_camera: str
    recorded_time: str
    simulated_offset_sec: float
    status: str = "Processed"

class VideoCreate(BaseModel):
    assigned_camera: str
    recorded_time: Optional[str] = None
    simulated_offset_sec: float = 0.0

class EventBase(BaseModel):
    id: str
    entity_id: str
    camera: str
    recorded_time: str
    corrected_time: str
    type: str
    confidence: float
    zone: str
    bbox: List[int]
    source_video: str

class DashboardStats(BaseModel):
    total_videos: int
    total_cameras: int
    total_detected_people: int
    total_events: int
    sync_status: str
    recent_activity: List[EventBase]

class InvestigationQuery(BaseModel):
    query: str

class InvestigationResponse(BaseModel):
    query: str
    reply: str
    cited_events: List[EventBase]
    engine_used: str = "rule_based"
