import sys
from pathlib import Path

# Add project root to sys.path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent.parent))

from fastapi.testclient import TestClient
from backend.main import app
from backend.database.database import init_db

def test_full_pipeline():
    init_db()
    client = TestClient(app)

    # 1. Health check
    resp = client.get("/api/health")
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "healthy"
    print("✓ Healthcheck PASSED:", data["service"], flush=True)

    # 2. Dashboard stats
    resp = client.get("/api/dashboard/stats")
    assert resp.status_code == 200
    stats = resp.json()
    assert stats["total_cameras"] >= 3
    assert stats["total_events"] >= 4
    print(f"✓ Dashboard Stats PASSED: {stats['total_cameras']} cameras, {stats['total_events']} events", flush=True)

    # 3. List cameras
    resp = client.get("/api/cameras")
    assert resp.status_code == 200
    cameras = resp.json()
    assert len(cameras) >= 3
    print(f"✓ Cameras List PASSED: {[c['id'] for c in cameras]}", flush=True)

    # 4. Offset update & automated event time reconciliation
    cam1 = cameras[0]["id"]
    new_offset = -15.0
    resp = client.patch(f"/api/cameras/{cam1}/offset", json={"clock_offset_sec": new_offset})
    assert resp.status_code == 200
    patch_data = resp.json()
    assert patch_data["new_offset_sec"] == new_offset
    print(f"✓ Clock Calibration PASSED: Camera {cam1} offset updated to {new_offset}s", flush=True)

    # 5. List events and verify sorted timeline
    resp = client.get("/api/events")
    assert resp.status_code == 200
    events = resp.json()
    assert len(events) >= 4
    for i in range(len(events) - 1):
        assert events[i]["corrected_time"] <= events[i + 1]["corrected_time"]
    print("✓ Chronological Timeline Sort PASSED: Events ordered by corrected time", flush=True)

    # 6. Investigation AI query
    resp = client.post("/api/investigate/query", json={"query": "What is the chronological sequence of detected events?"})
    assert resp.status_code == 200
    inv = resp.json()
    assert len(inv["cited_events"]) > 0
    assert "Chronological" in inv["reply"]
    print("✓ Investigation Assistant Query PASSED:", flush=True)
    print("  Engine:", inv["engine_used"], flush=True)
    print("  Citations:", len(inv["cited_events"]), flush=True)

    print("\nALL PHASE 2 BACKEND VERIFICATIONS SUCCEEDED!", flush=True)

if __name__ == "__main__":
    test_full_pipeline()
