import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  checkBackendHealth, 
  fetchCameras, 
  fetchVideos, 
  fetchEvents, 
  updateCameraOffsetApi 
} from '../services/api';

const ForensicContext = createContext();

export const initialCameras = [
  { id: 'CAM-01', name: 'Main Lobby Entrance', location: 'Building A - North', resolution: '1080p', status: 'Online', clockOffsetSec: -12.5, recordedStart: '2026-11-29T20:00:00' },
  { id: 'CAM-02', name: 'Corridor 2F Central', location: 'Building A - 2nd Floor', resolution: '720p', status: 'Online', clockOffsetSec: 45.0, recordedStart: '2026-11-29T20:02:15' },
  { id: 'CAM-03', name: 'Emergency Exit Stairwell', location: 'Building B - Stairwell 3', resolution: '1080p', status: 'Idle', clockOffsetSec: 0.0, recordedStart: '2026-11-29T20:01:30' },
];

export const initialEvents = [
  {
    id: 'EVT-101',
    entityId: 'PERSON-01',
    camera: 'CAM-01',
    recordedTime: '2026-11-29T20:00:15',
    correctedTime: '2026-11-29T20:00:27.5',
    type: 'Person Detected',
    confidence: 0.94,
    zone: 'Lobby Entrance Turnstile',
    bbox: [120, 80, 240, 380],
    sourceVideo: 'lobby_cam1_rec01.mp4'
  },
  {
    id: 'EVT-102',
    entityId: 'PERSON-01',
    camera: 'CAM-02',
    recordedTime: '2026-11-29T20:02:00',
    correctedTime: '2026-11-29T20:01:15',
    type: 'Person Appeared Near Door',
    confidence: 0.89,
    zone: 'Office 204 Entry',
    bbox: [310, 140, 420, 410],
    sourceVideo: 'corridor_cam2_rec01.mp4'
  },
  {
    id: 'EVT-103',
    entityId: 'PERSON-02',
    camera: 'CAM-01',
    recordedTime: '2026-11-29T20:03:10',
    correctedTime: '2026-11-29T20:03:22.5',
    type: 'Person Entered Area',
    confidence: 0.91,
    zone: 'Lobby Elevator Bank',
    bbox: [480, 95, 600, 390],
    sourceVideo: 'lobby_cam1_rec01.mp4'
  },
  {
    id: 'EVT-104',
    entityId: 'PERSON-01',
    camera: 'CAM-03',
    recordedTime: '2026-11-29T20:05:40',
    correctedTime: '2026-11-29T20:05:40',
    type: 'Person Exited Area',
    confidence: 0.88,
    zone: 'Fire Exit Door B-1',
    bbox: [220, 160, 330, 400],
    sourceVideo: 'stairwell_cam3_rec01.mp4'
  }
];

export const ForensicProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState('light'); // Default to light theme as requested!
  const [cameras, setCameras] = useState(initialCameras);
  const [videos, setVideos] = useState([
    {
      id: 'VID-001',
      name: 'lobby_cam1_rec01.mp4',
      size: '28.4 MB',
      duration: '00:06:12',
      fps: 30,
      assignedCamera: 'CAM-01',
      recordedTime: '2026-11-29 20:00:00',
      simulatedOffsetSec: -12.5,
      status: 'Processed'
    },
    {
      id: 'VID-002',
      name: 'corridor_cam2_rec01.mp4',
      size: '19.2 MB',
      duration: '00:04:45',
      fps: 25,
      assignedCamera: 'CAM-02',
      recordedTime: '2026-11-29 20:02:15',
      simulatedOffsetSec: 45.0,
      status: 'Processed'
    },
    {
      id: 'VID-003',
      name: 'stairwell_cam3_rec01.mp4',
      size: '34.8 MB',
      duration: '00:08:20',
      fps: 30,
      assignedCamera: 'CAM-03',
      recordedTime: '2026-11-29 20:01:30',
      simulatedOffsetSec: 0.0,
      status: 'Processed'
    }
  ]);

  const [events, setEvents] = useState(initialEvents);
  const [selectedEvent, setSelectedEvent] = useState(initialEvents[0]);
  const [systemSyncStatus, setSystemSyncStatus] = useState('Synchronized (3 Cameras)');
  const [backendConnected, setBackendConnected] = useState(false);

  // Sync HTML root class with theme
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Sync state from FastAPI Backend
  const reloadFromBackend = async () => {
    try {
      const health = await checkBackendHealth();
      if (health.online) {
        setBackendConnected(true);

        const [camData, vidData, evtData] = await Promise.all([
          fetchCameras(),
          fetchVideos(),
          fetchEvents()
        ]);

        if (camData && camData.length > 0) {
          setCameras(camData.map(c => ({
            id: c.id,
            name: c.name,
            location: c.location,
            resolution: c.resolution,
            status: c.status,
            clockOffsetSec: c.clock_offset_sec,
            recordedStart: c.recorded_start
          })));
        }

        if (vidData && vidData.length > 0) {
          setVideos(vidData.map(v => ({
            id: v.id,
            name: v.name,
            size: v.size,
            duration: v.duration,
            fps: v.fps,
            assignedCamera: v.assigned_camera,
            recordedTime: v.recorded_time,
            simulatedOffsetSec: v.simulated_offset_sec,
            status: v.status
          })));
        }

        if (evtData && evtData.length > 0) {
          const mappedEvts = evtData.map(e => ({
            id: e.id,
            entityId: e.entity_id,
            camera: e.camera,
            recordedTime: e.recorded_time,
            correctedTime: e.corrected_time,
            type: e.type,
            confidence: e.confidence,
            zone: e.zone,
            bbox: e.bbox,
            sourceVideo: e.source_video
          }));
          setEvents(mappedEvts);
          if (!selectedEvent && mappedEvts.length > 0) {
            setSelectedEvent(mappedEvts[0]);
          }
        }
      } else {
        setBackendConnected(false);
      }
    } catch (err) {
      console.warn("Backend not yet connected; using local fallback state", err);
      setBackendConnected(false);
    }
  };

  useEffect(() => {
    reloadFromBackend();
    const interval = setInterval(reloadFromBackend, 5000);
    return () => clearInterval(interval);
  }, []);

  // Update offset both locally and on backend
  const updateCameraOffset = async (cameraId, offsetSec) => {
    const numericOffset = parseFloat(offsetSec) || 0;
    // Local optimistic update
    setCameras(prev => prev.map(c => c.id === cameraId ? { ...c, clockOffsetSec: numericOffset } : c));
    setVideos(prev => prev.map(v => v.assignedCamera === cameraId ? { ...v, simulatedOffsetSec: numericOffset } : v));

    try {
      if (backendConnected) {
        await updateCameraOffsetApi(cameraId, numericOffset);
        // Reload recomputed event timestamps from backend
        const updatedEvts = await fetchEvents();
        if (updatedEvts && updatedEvts.length > 0) {
          setEvents(updatedEvts.map(e => ({
            id: e.id,
            entityId: e.entity_id,
            camera: e.camera,
            recordedTime: e.recorded_time,
            correctedTime: e.corrected_time,
            type: e.type,
            confidence: e.confidence,
            zone: e.zone,
            bbox: e.bbox,
            sourceVideo: e.source_video
          })));
        }
      }
    } catch (e) {
      console.error("Failed to sync offset to backend", e);
    }
  };

  const addUploadedVideo = (newVideo) => {
    setVideos(prev => [newVideo, ...prev]);
  };

  return (
    <ForensicContext.Provider value={{
      activeTab,
      setActiveTab,
      theme,
      setTheme,
      toggleTheme,
      cameras,
      setCameras,
      videos,
      setVideos,
      events,
      setEvents,
      selectedEvent,
      setSelectedEvent,
      systemSyncStatus,
      setSystemSyncStatus,
      backendConnected,
      reloadFromBackend,
      updateCameraOffset,
      addUploadedVideo
    }}>
      {children}
    </ForensicContext.Provider>
  );
};

export const useForensic = () => useContext(ForensicContext);
