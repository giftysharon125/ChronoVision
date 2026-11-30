from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path
import os

from backend.database.database import init_db
from backend.routes.api import router as api_router

app = FastAPI(
    title="ChronoVision Forensic Core API",
    description="Multi-Camera Incident Timeline Reconstruction System API",
    version="1.0.0"
)

# CORS Configuration for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Startup event: Initialize DB
@app.on_event("startup")
def on_startup():
    init_db()

# Include API Router
app.include_router(api_router)

# Mount media directories if present
DATASETS_DIR = Path(__file__).parent.parent / "datasets"
PROCESSED_DIR = Path(__file__).parent.parent / "processed_videos"
os.makedirs(DATASETS_DIR, exist_ok=True)
os.makedirs(PROCESSED_DIR, exist_ok=True)

app.mount("/media/datasets", StaticFiles(directory=str(DATASETS_DIR)), name="datasets")
app.mount("/media/processed", StaticFiles(directory=str(PROCESSED_DIR)), name="processed")

@app.get("/")
def root():
    return {
        "message": "ChronoVision API is online",
        "docs_url": "/docs",
        "health_check": "/api/health"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
