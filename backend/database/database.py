import sqlite3
import os
import json
from pathlib import Path

DB_PATH = Path(__file__).parent / "chronovision.db"

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()

    # Create cameras table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS cameras (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        location TEXT NOT NULL,
        resolution TEXT NOT NULL DEFAULT '1080p',
        status TEXT NOT NULL DEFAULT 'Online',
        clock_offset_sec REAL NOT NULL DEFAULT 0.0,
        recorded_start TEXT
    );
    """)

    # Create videos table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS videos (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        size TEXT NOT NULL,
        duration TEXT NOT NULL,
        fps REAL NOT NULL DEFAULT 30.0,
        assigned_camera TEXT NOT NULL,
        recorded_time TEXT NOT NULL,
        simulated_offset_sec REAL NOT NULL DEFAULT 0.0,
        status TEXT NOT NULL DEFAULT 'Processed',
        FOREIGN KEY (assigned_camera) REFERENCES cameras(id)
    );
    """)

    # Create events table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS events (
        id TEXT PRIMARY KEY,
        entity_id TEXT NOT NULL,
        camera TEXT NOT NULL,
        recorded_time TEXT NOT NULL,
        corrected_time TEXT NOT NULL,
        type TEXT NOT NULL,
        confidence REAL NOT NULL,
        zone TEXT NOT NULL,
        bbox TEXT NOT NULL,
        source_video TEXT NOT NULL,
        FOREIGN KEY (camera) REFERENCES cameras(id)
    );
    """)

    conn.commit()

    # Seed initial cameras if empty
    cursor.execute("SELECT COUNT(*) FROM cameras;")
    if cursor.fetchone()[0] == 0:
        initial_cameras = [
            ('CAM-01', 'Main Lobby Entrance', 'Building A - North', '1080p', 'Online', -12.5, '2026-11-29T20:00:00'),
            ('CAM-02', 'Corridor 2F Central', 'Building A - 2nd Floor', '720p', 'Online', 45.0, '2026-11-29T20:02:15'),
            ('CAM-03', 'Emergency Exit Stairwell', 'Building B - Stairwell 3', '1080p', 'Idle', 0.0, '2026-11-29T20:01:30'),
        ]
        cursor.executemany("""
            INSERT INTO cameras (id, name, location, resolution, status, clock_offset_sec, recorded_start)
            VALUES (?, ?, ?, ?, ?, ?, ?);
        """, initial_cameras)

    # Seed initial videos if empty
    cursor.execute("SELECT COUNT(*) FROM videos;")
    if cursor.fetchone()[0] == 0:
        initial_videos = [
            ('VID-001', 'lobby_cam1_rec01.mp4', '28.4 MB', '00:06:12', 30.0, 'CAM-01', '2026-11-29 20:00:00', -12.5, 'Processed'),
            ('VID-002', 'corridor_cam2_rec01.mp4', '19.2 MB', '00:04:45', 25.0, 'CAM-02', '2026-11-29 20:02:15', 45.0, 'Processed'),
            ('VID-003', 'stairwell_cam3_rec01.mp4', '34.8 MB', '00:08:20', 30.0, 'CAM-03', '2026-11-29 20:01:30', 0.0, 'Processed'),
        ]
        cursor.executemany("""
            INSERT INTO videos (id, name, size, duration, fps, assigned_camera, recorded_time, simulated_offset_sec, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);
        """, initial_videos)

    # Seed initial events if empty
    cursor.execute("SELECT COUNT(*) FROM events;")
    if cursor.fetchone()[0] == 0:
        initial_events = [
            ('EVT-101', 'PERSON-01', 'CAM-01', '2026-11-29T20:00:15', '2026-11-29T20:00:27.5', 'Person Detected', 0.94, 'Lobby Entrance Turnstile', json.dumps([120, 80, 240, 380]), 'lobby_cam1_rec01.mp4'),
            ('EVT-102', 'PERSON-01', 'CAM-02', '2026-11-29T20:02:00', '2026-11-29T20:01:15', 'Person Appeared Near Door', 0.89, 'Office 204 Entry', json.dumps([310, 140, 420, 410]), 'corridor_cam2_rec01.mp4'),
            ('EVT-103', 'PERSON-02', 'CAM-01', '2026-11-29T20:03:10', '2026-11-29T20:03:22.5', 'Person Entered Area', 0.91, 'Lobby Elevator Bank', json.dumps([480, 95, 600, 390]), 'lobby_cam1_rec01.mp4'),
            ('EVT-104', 'PERSON-01', 'CAM-03', '2026-11-29T20:05:40', '2026-11-29T20:05:40', 'Person Exited Area', 0.88, 'Fire Exit Door B-1', json.dumps([220, 160, 330, 400]), 'stairwell_cam3_rec01.mp4'),
        ]
        cursor.executemany("""
            INSERT INTO events (id, entity_id, camera, recorded_time, corrected_time, type, confidence, zone, bbox, source_video)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
        """, initial_events)

    conn.commit()
    conn.close()

if __name__ == "__main__":
    init_db()
    print("Database initialized successfully at", DB_PATH)
