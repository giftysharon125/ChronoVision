import React, { createContext, useContext, useState, useEffect } from 'react';

const ForensicContext = createContext();

export const initialCameras = [
  { id: 'CAM-01', name: 'Main Lobby Entrance', location: 'Building A - North', resolution: '1080p', status: 'Online', clockOffsetSec: -12.5, recordedStart: '2026-11-29T20:00:00' },
  { id: 'CAM-02', name: 'Corridor 2F Central', location: 'Building A - 2nd Floor', resolution: '720p', status: 'Online', clockOffsetSec: +45.0, recordedStart: '2026-11-29T20:02:15' },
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

  // Helper to update camera offset
  const updateCameraOffset = (cameraId, offsetSec) => {
    setCameras(prev => prev.map(c => c.id === cameraId ? { ...c, clockOffsetSec: parseFloat(offsetSec) || 0 } : c));
    setVideos(prev => prev.map(v => v.assignedCamera === cameraId ? { ...v, simulatedOffsetSec: parseFloat(offsetSec) || 0 } : v));
  };

  const addUploadedVideo = (newVideo) => {
    setVideos(prev => [newVideo, ...prev]);
  };

  return (
    <ForensicContext.Provider value={{
      activeTab,
      setActiveTab,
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
      updateCameraOffset,
      addUploadedVideo
    }}>
      {children}
    </ForensicContext.Provider>
  );
};

export const useForensic = () => useContext(ForensicContext);
