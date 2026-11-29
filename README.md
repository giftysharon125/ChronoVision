# ChronoVision: AI-Powered Multi-Camera Incident Timeline Reconstruction System

ChronoVision is a digital forensic investigation platform that reconstructs a unified chronological timeline from multiple fragmented CCTV video recordings.

Surveillance environments frequently suffer from:
- Desynchronized hardware clocks and incorrect timestamp overlays (OSD).
- Fragmented video footage across disparate camera manufacturers.
- Unmonitored temporal gaps between camera fields of view.
- Varying exposure, angles, and quality.

ChronoVision solves this by treating discrete uploaded videos as independent virtual CCTV sensors, applying non-destructive clock offset calibration ($T_{\text{corrected}} = T_{\text{recorded}} - \Delta t$), executing YOLOv8 + ByteTrack entity tracking, and generating a verified chronological incident sequence queryable via an anti-hallucinating AI investigation assistant.

---

## Architecture Overview

```
ChronoVision/
  frontend/                # React.js + Vite + Tailwind CSS + Lucide + Recharts
    src/
      components/          # Navbar, Sidebar, StatCards
      context/             # ForensicContext global state
      pages/               # 8 Dedicated Forensic Dashboards & Modules
  backend/                 # Python FastAPI forensic backend
    main.py                # Server entrypoint
    routes/                # API route definitions
    services/              # Video processing, sync, detection, timeline, AI
    database/              # SQLite timeline & camera persistence
    models/                # Pydantic schemas and database models
  datasets/                # Sample multi-camera surveillance footage
  processed_videos/        # Annotated video outputs with detection overlays
```

---

## 8 Integrated Modules

1. **Dashboard:** Key forensic metrics, cross-camera detection density over time, camera event volume, and quick incident timeline milestones.
2. **Video Upload:** Ingest MP4, AVI, MOV videos, assign virtual camera IDs, nominal timestamps, and simulated clock drift offsets.
3. **Camera Management:** Virtual surveillance network topology, sensor health, and individual camera offset calibration.
4. **Clock Synchronization:** Side-by-side original vs reconciled time calculation ($T_{\text{corr}} = T_{\text{rec}} - \text{Offset}$) and auto-sync roadmap.
5. **AI Detection:** YOLOv8 person detection bounding boxes, confidence distribution, and intra-camera ByteTrack IDs.
6. **Timeline Reconstruction:** Chronological sequence of events across all camera feeds with gap preservation.
7. **AI Investigation Assistant:** Grounded forensic Q&A assistant citing verified timeline facts without hallucination.
8. **Evidence Viewer:** Synchronized forensic playback with frame-accurate time jumping and bounding overlays.

---

## Running ChronoVision Frontend (Phase 1)

### Requirements
- Node.js v18+
- npm v9+

### Commands (Windows PowerShell)

```powershell
cd d:\ChronoVision\frontend
npm run dev
```

Open your browser at `http://localhost:5173` to interact with the ChronoVision Forensic Console.
