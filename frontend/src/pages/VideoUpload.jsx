import React, { useState } from 'react';
import { 
  UploadCloud, 
  FileVideo, 
  Clock, 
  Cctv, 
  Plus, 
  Play, 
  CheckCircle2, 
  AlertTriangle,
  Info,
  Radio,
  Compass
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
      setStatusMessage({ type: 'success', text: `Successfully registered virtual sensor node ${cameraId}. Payload ready for timeline reconstruction.` });
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="pb-3 border-b border-white/[0.07] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00f5d4] shadow-[0_0_8px_#00f5d4] animate-pulse"></span>
            <h1 className="text-2xl font-black tracking-tight text-white font-mono flex items-center space-x-2">
              <span>STREAM INTAKE // SENSOR PAYLOAD DEPLOYMENT</span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Simulate multi-sensor drone / surveillance environments by uploading discrete video streams representing independent cameras.
          </p>
        </div>
      </div>

      {/* Info notice */}
      <div className="p-4 rounded-2xl bg-[#090d15] border border-white/[0.07] text-slate-300 text-xs flex items-start space-x-3 shadow-hud-card font-mono text-[11px]">
        <Info className="w-5 h-5 text-[#00f5d4] flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <span className="font-bold text-[#00f5d4]">VIRTUAL SENSOR SIMULATION: </span>
          Each uploaded video file represents an independent virtual CCTV sensor. You can independently configure nominal recorded timestamps and simulated clock drift offsets (&plusmn; seconds) to replicate real-world desynchronized forensic challenges.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form: Ingest New Video Stream */}
        <div className="lg:col-span-7 relative bg-[#090d15] border border-white/[0.08] rounded-2xl p-6 shadow-hud-card overflow-hidden">
          <div className="hud-corner-tl"></div>
          <div className="hud-corner-tr"></div>
          <div className="hud-corner-bl"></div>
          <div className="hud-corner-br"></div>

          <h2 className="text-xs font-bold text-white uppercase tracking-widest font-mono mb-4 flex items-center space-x-2">
            <UploadCloud className="w-4 h-4 text-[#00f5d4]" />
            <span>Virtual Sensor Stream Configuration</span>
          </h2>

          <form onSubmit={handleSimulatedUpload} className="space-y-4">
            {/* File Drag and Drop Zone */}
            <div className="border-2 border-dashed border-white/[0.1] hover:border-[#00f5d4]/50 rounded-2xl p-6 text-center cursor-pointer transition-colors bg-[#0c121d]/50 relative">
              <input 
                type="file" 
                accept=".mp4,.avi,.mov,video/mp4,video/quicktime,video/x-msvideo"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <FileVideo className="w-10 h-10 text-[#00f5d4] mx-auto mb-2" />
              <div className="text-xs font-bold font-mono text-white">
                {selectedFile ? selectedFile.name : 'DROP SURVEILLANCE VIDEO FILE OR CLICK TO BROWSE'}
              </div>
              <p className="text-[11px] text-slate-500 mt-1 font-mono">
                Accepted video formats: MP4 (H.264), AVI, MOV (QuickTime)
              </p>
            </div>

            {/* Camera Assignment & Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1 font-bold">Sensor ID</label>
                <div className="relative">
                  <Cctv className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input 
                    type="text" 
                    value={cameraId}
                    onChange={(e) => setCameraId(e.target.value)}
                    placeholder="e.g. CAM-04" 
                    className="w-full pl-9 pr-3 py-2 bg-[#0c121d] border border-white/[0.1] rounded-xl text-xs text-white font-mono focus:border-[#00f5d4] outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1 font-bold">Sensor Location / Label</label>
                <input 
                  type="text" 
                  value={cameraName}
                  onChange={(e) => setCameraName(e.target.value)}
                  placeholder="e.g. West Perimeter Gate" 
                  className="w-full px-3 py-2 bg-[#0c121d] border border-white/[0.1] rounded-xl text-xs text-white font-mono focus:border-[#00f5d4] outline-none"
                  required
                />
              </div>
            </div>

            {/* Timestamp & Simulated Clock Offset */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono">
              <div>
                <label className="block text-[10px] uppercase text-slate-400 mb-1 font-bold">Recorded OSD Timestamp</label>
                <input 
                  type="datetime-local" 
                  value={recordedTimestamp}
                  onChange={(e) => setRecordedTimestamp(e.target.value)}
                  className="w-full px-3 py-2 bg-[#0c121d] border border-white/[0.1] rounded-xl text-xs text-white focus:border-[#00f5d4] outline-none"
                  required
                />
                <span className="text-[10px] text-slate-500">Unsynchronized time displayed on video OSD</span>
              </div>

              <div>
                <label className="block text-[10px] uppercase text-slate-400 mb-1 font-bold">Clock Offset (Seconds)</label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input 
                    type="number" 
                    step="0.1"
                    value={clockOffset}
                    onChange={(e) => setClockOffset(e.target.value)}
                    placeholder="+15.0 or -10.5" 
                    className="w-full pl-9 pr-3 py-2 bg-[#0c121d] border border-white/[0.1] rounded-xl text-xs text-white focus:border-[#00f5d4] outline-none"
                    required
                  />
                </div>
                <span className="text-[10px] text-slate-500">Positive: clock was fast; Negative: clock was slow</span>
              </div>
            </div>

            {statusMessage && (
              <div className={`p-3 rounded-xl text-xs font-mono flex items-center space-x-2 ${
                statusMessage.type === 'error' ? 'bg-red-950/60 border border-red-500/40 text-red-200' :
                statusMessage.type === 'success' ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-200' :
                'bg-[#0c121d] border border-white/[0.08] text-slate-300'
              }`}>
                {statusMessage.type === 'error' ? <AlertTriangle className="w-4 h-4 text-red-400" /> : <CheckCircle2 className="w-4 h-4 text-[#00f5d4]" />}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-2.5 bg-[#00f5d4] hover:bg-[#00f5d4]/90 disabled:opacity-50 text-slate-950 font-bold font-mono rounded-xl text-xs transition-all flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(0,245,212,0.3)]"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                  <span>DEPLOYING SENSOR PAYLOAD...</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>REGISTER & INGEST SURVEILLANCE FEED</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Panel: Ingested Video Feeds */}
        <div className="lg:col-span-5 space-y-4">
          {previewUrl && (
            <div className="relative bg-[#090d15] border border-white/[0.08] rounded-2xl p-4 shadow-hud-card">
              <h3 className="text-[10px] font-mono uppercase text-slate-400 mb-2 flex items-center space-x-2 font-bold tracking-wider">
                <Play className="w-3.5 h-3.5 text-[#00f5d4]" />
                <span>Uploaded Video Preview</span>
              </h3>
              <video 
                src={previewUrl} 
                controls 
                className="w-full rounded-xl max-h-56 bg-black border border-white/[0.08]"
              />
            </div>
          )}

          <div className="relative bg-[#090d15] border border-white/[0.08] rounded-2xl p-5 shadow-hud-card">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono mb-3">
              Ingested Video Payloads ({videos.length})
            </h3>
            <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
              {videos.map((vid) => (
                <div key={vid.id} className="p-3 bg-[#0c121e]/80 border border-white/[0.06] rounded-xl text-xs space-y-1.5 font-mono">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{vid.assignedCamera}</span>
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#00f5d4]/10 text-[#00f5d4] border border-[#00f5d4]/30 font-bold">
                      {vid.status}
                    </span>
                  </div>
                  <div className="text-slate-300 text-[11px] truncate">{vid.name}</div>
                  <div className="flex justify-between text-slate-400 text-[10px]">
                    <span>Dur: {vid.duration} ({vid.fps} FPS)</span>
                    <span className="text-[#00f5d4]">Offset: {vid.simulatedOffsetSec > 0 ? `+${vid.simulatedOffsetSec}s` : `${vid.simulatedOffsetSec}s`}</span>
                  </div>
                  <div className="text-[10px] text-slate-500">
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
