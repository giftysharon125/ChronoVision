import React, { useState } from 'react';
import { 
  UploadCloud, 
  FileVideo, 
  Clock, 
  Cctv, 
  Plus, 
  Trash2, 
  Play, 
  CheckCircle2, 
  AlertTriangle,
  Info
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';

export default function VideoUpload() {
  const { videos, addUploadedVideo, cameras, setCameras } = useForensic();

  const [selectedFile, setSelectedFile] = useState(null);
  const [cameraId, setCameraId] = useState('CAM-04');
  const [cameraName, setCameraName] = useState('West Perimeter Gate');
  const [recordedTimestamp, setRecordedTimestamp] = useState('2026-11-29T20:01:00');
  const [clockOffset, setClockOffset] = useState(-5.0);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ['video/mp4', 'video/quicktime', 'video/x-msvideo', 'video/avi'];
      if (!validTypes.includes(file.type) && !file.name.match(/\.(mp4|avi|mov)$/i)) {
        setStatusMessage({ type: 'error', text: 'Unsupported format. ChronoVision accepts MP4, AVI, and MOV CCTV containers.' });
        return;
      }
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setStatusMessage({ type: 'success', text: `Selected: ${file.name} (${(file.size / (1024 * 1024)).toFixed(1)} MB)` });
    }
  };

  const handleSimulatedUpload = (e) => {
    e.preventDefault();
    if (!selectedFile && !cameraName) return;

    setIsProcessing(true);
    setStatusMessage({ type: 'info', text: 'Ingesting virtual CCTV feed, indexing timestamps, and initializing YOLOv8 model...' });

    setTimeout(() => {
      const newVideo = {
        id: `VID-${String(videos.length + 1).padStart(3, '0')}`,
        name: selectedFile ? selectedFile.name : `virtual_${cameraId.toLowerCase()}_feed.mp4`,
        size: selectedFile ? `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB` : '24.5 MB',
        duration: '00:05:30',
        fps: 30,
        assignedCamera: cameraId,
        recordedTime: recordedTimestamp.replace('T', ' '),
        simulatedOffsetSec: parseFloat(clockOffset) || 0,
        status: 'Processed'
      };

      addUploadedVideo(newVideo);

      // Register camera if not already in roster
      if (!cameras.some(c => c.id === cameraId)) {
        setCameras(prev => [...prev, {
          id: cameraId,
          name: cameraName,
          location: 'Virtual Test Sector',
          resolution: '1080p',
          status: 'Online',
          clockOffsetSec: parseFloat(clockOffset) || 0,
          recordedStart: recordedTimestamp
        }]);
      }

      setIsProcessing(false);
      setSelectedFile(null);
      setPreviewUrl(null);
      setStatusMessage({ type: 'success', text: `Successfully registered virtual camera node ${cameraId}. Feed ready for timeline reconstruction.` });
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 flex items-center space-x-2">
          <span>Multi-Camera Video Upload & Ingestion</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Simulate multi-camera surveillance environments by uploading independent video recordings representing discrete physical cameras.
        </p>
      </div>

      {/* Info notice about virtual camera simulation */}
      <div className="p-4 rounded-xl bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-800/40 text-cyan-900 dark:text-cyan-200 text-xs flex items-start space-x-3 shadow-sm">
        <Info className="w-5 h-5 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <span className="font-semibold text-cyan-950 dark:text-cyan-300">Virtual Camera Multi-Node Architecture: </span>
          Each uploaded video file represents an independent virtual CCTV sensor. You can independently configure recorded hardware timestamps and simulated clock drift offsets (seconds faster or slower than actual wall-clock time) to replicate real-world multi-camera forensic challenges.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form: Ingest New Video Stream */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider font-mono mb-4 flex items-center space-x-2">
            <UploadCloud className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>Virtual Camera Stream Configuration</span>
          </h2>

          <form onSubmit={handleSimulatedUpload} className="space-y-4">
            {/* File Drag and Drop Zone */}
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-500/50 rounded-xl p-6 text-center cursor-pointer transition-colors bg-slate-50 dark:bg-slate-900/40 relative">
              <input 
                type="file" 
                accept=".mp4,.avi,.mov,video/mp4,video/quicktime,video/x-msvideo"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <FileVideo className="w-10 h-10 text-teal-600 dark:text-teal-400 mx-auto mb-2" />
              <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {selectedFile ? selectedFile.name : 'Drop CCTV video file or click to browse'}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Accepted video formats: MP4 (H.264), AVI, MOV (QuickTime)
              </p>
            </div>

            {/* Camera Assignment & Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-600 dark:text-slate-400 mb-1">Virtual Camera ID</label>
                <div className="relative">
                  <Cctv className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input 
                    type="text" 
                    value={cameraId}
                    onChange={(e) => setCameraId(e.target.value)}
                    placeholder="e.g. CAM-04" 
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 font-mono focus:border-teal-500 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-600 dark:text-slate-400 mb-1">Camera Location / Name</label>
                <input 
                  type="text" 
                  value={cameraName}
                  onChange={(e) => setCameraName(e.target.value)}
                  placeholder="e.g. South Parking Gate" 
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:border-teal-500 outline-none"
                  required
                />
              </div>
            </div>

            {/* Timestamp & Simulated Clock Offset */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-600 dark:text-slate-400 mb-1">Recorded Hardware Timestamp</label>
                <input 
                  type="datetime-local" 
                  value={recordedTimestamp}
                  onChange={(e) => setRecordedTimestamp(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 font-mono focus:border-teal-500 outline-none"
                  required
                />
                <span className="text-[11px] text-slate-500">Unsynchronized time displayed on video OSD</span>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-600 dark:text-slate-400 mb-1">Simulated Clock Offset (Seconds)</label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input 
                    type="number" 
                    step="0.1"
                    value={clockOffset}
                    onChange={(e) => setClockOffset(e.target.value)}
                    placeholder="+15.0 or -10.5" 
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 font-mono focus:border-teal-500 outline-none"
                    required
                  />
                </div>
                <span className="text-[11px] text-slate-500">Positive: clock was fast; Negative: clock was slow</span>
              </div>
            </div>

            {statusMessage && (
              <div className={`p-3 rounded-lg text-xs flex items-center space-x-2 ${
                statusMessage.type === 'error' ? 'bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 text-red-800 dark:text-red-200' :
                statusMessage.type === 'success' ? 'bg-teal-50 dark:bg-teal-950/60 border border-teal-300 dark:border-teal-800 text-teal-800 dark:text-teal-200' :
                'bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-300'
              }`}>
                {statusMessage.type === 'error' ? <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" /> : <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold rounded-lg text-sm transition-all flex items-center justify-center space-x-2 shadow-sm"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Processing Video Stream...</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Register & Ingest CCTV Feed</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Panel: Active Video Feed Roster & Preview */}
        <div className="lg:col-span-5 space-y-4">
          {previewUrl && (
            <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm">
              <h3 className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400 mb-2 flex items-center space-x-2">
                <Play className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>Uploaded Video Preview</span>
              </h3>
              <video 
                src={previewUrl} 
                controls 
                className="w-full rounded-lg max-h-56 bg-black border border-slate-200 dark:border-slate-800"
              />
            </div>
          )}

          <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider font-mono mb-3">
              Ingested Video Streams ({videos.length})
            </h3>
            <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
              {videos.map((vid) => (
                <div key={vid.id} className="p-3 bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-lg text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-200">{vid.assignedCamera}</span>
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 border border-teal-300 dark:border-teal-800">
                      {vid.status}
                    </span>
                  </div>
                  <div className="text-slate-700 dark:text-slate-300 font-mono text-[11px] truncate">{vid.name}</div>
                  <div className="flex justify-between text-slate-500 dark:text-slate-400 text-[11px] font-mono">
                    <span>Dur: {vid.duration} ({vid.fps} FPS)</span>
                    <span>Offset: {vid.simulatedOffsetSec > 0 ? `+${vid.simulatedOffsetSec}s` : `${vid.simulatedOffsetSec}s`}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                    Recorded start: {vid.recordedTime}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
