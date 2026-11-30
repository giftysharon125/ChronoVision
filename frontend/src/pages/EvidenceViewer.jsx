import React, { useState } from 'react';
import { 
  Video, 
  Clock, 
  Cctv, 
  Crosshair, 
  ShieldCheck, 
  Play, 
  Pause, 
  RotateCcw, 
  Download, 
  Tag, 
  Maximize2 
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';

export default function EvidenceViewer() {
  const { selectedEvent, setSelectedEvent, events, cameras, videos } = useForensic();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState(15.2);

  const activeEvent = selectedEvent || events[0];
  const camInfo = cameras.find(c => c.id === activeEvent.camera);
  const videoInfo = videos.find(v => v.assignedCamera === activeEvent.camera);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-2 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 flex items-center space-x-2">
            <span>Synchronized Forensic Evidence Viewer</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Frame-accurate forensic playback tied to reconciled timeline milestones and YOLOv8 bounding annotations.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded-lg flex items-center space-x-2 shadow-sm">
          <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>Chain-of-Custody Verified</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Surveillance Monitor Viewport */}
        <div className="lg:col-span-8 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col shadow-sm">
          {/* Top Video Header Bar */}
          <div className="px-5 py-3 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between font-mono text-xs">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
              <span className="font-bold text-slate-800 dark:text-slate-200">FEED [{activeEvent.camera}]</span>
              <span className="text-slate-500 dark:text-slate-400">&bull; {camInfo?.name || 'SURVEILLANCE NODE'}</span>
            </div>
            <div className="text-teal-700 dark:text-teal-400 font-semibold">
              RECONCILED: {activeEvent.correctedTime}
            </div>
          </div>

          {/* Video Player / Canvas Simulation Container */}
          <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden border-b border-slate-200 dark:border-slate-800">
            {/* OSD Surveillance Watermark */}
            <div className="absolute top-4 left-4 z-10 font-mono text-xs text-teal-300 bg-black/60 px-3 py-1.5 rounded border border-teal-500/30 space-y-0.5">
              <div>CAM: {activeEvent.camera} [{camInfo?.resolution || '1080p'}]</div>
              <div className="text-slate-300">REC OSD: {activeEvent.recordedTime}</div>
              <div className="text-teal-300 font-bold">RECONCILED: {activeEvent.correctedTime}</div>
            </div>

            {/* Bounding Box Visual Overlay */}
            <div 
              className="absolute border-2 border-teal-400 bg-teal-500/15 rounded z-10 flex flex-col justify-between p-1.5 shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all"
              style={{
                top: '25%',
                left: '32%',
                width: '32%',
                height: '60%'
              }}
            >
              <div className="bg-teal-500 text-slate-950 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded w-fit flex items-center space-x-1">
                <Crosshair className="w-3 h-3" />
                <span>{activeEvent.entityId} ({(activeEvent.confidence * 100).toFixed(0)}%)</span>
              </div>
              <div className="text-[10px] font-mono text-teal-200 bg-black/80 px-1.5 py-0.5 rounded self-end border border-teal-800">
                Zone: {activeEvent.zone}
              </div>
            </div>

            {/* Simulated Frame Placeholder / Render Canvas */}
            <div className="text-center font-mono text-xs text-slate-500 space-y-2 select-none">
              <Video className="w-12 h-12 mx-auto text-slate-600" />
              <div>CCTV SYNCHRONIZED STREAM PLAYBACK</div>
              <div className="text-[10px] text-slate-600">Container: {activeEvent.sourceVideo}</div>
            </div>
          </div>

          {/* Player Controls Bar */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold transition-all shadow-sm"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
              <button 
                onClick={() => setCurrentTimeSec(0)}
                className="p-2.5 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all border border-slate-200 dark:border-slate-700 shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <div className="text-slate-700 dark:text-slate-300">
                <span className="text-teal-700 dark:text-teal-400 font-bold">00:00:{Math.floor(currentTimeSec).toString().padStart(2, '0')}</span> / {videoInfo?.duration || '00:05:00'}
              </div>
            </div>

            <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400">
              <span>Playback Rate:</span>
              <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-xs">1.0x (30 FPS)</span>
            </div>
          </div>
        </div>

        {/* Forensic Metadata & Event Inspector Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          {/* Active Event Card */}
          <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-teal-700 dark:text-teal-400">{activeEvent.id}</span>
              <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300">
                Entity: {activeEvent.entityId}
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <span className="text-slate-500 dark:text-slate-500 block text-[10px] uppercase">Event Classification:</span>
                <span className="text-slate-900 dark:text-slate-100 font-semibold text-sm">{activeEvent.type}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-900/80 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-slate-500 dark:text-slate-500 block text-[10px]">RECORDED (OSD):</span>
                  <span className="text-slate-800 dark:text-slate-300">{activeEvent.recordedTime}</span>
                </div>
                <div>
                  <span className="text-teal-700 dark:text-teal-400 block text-[10px] font-bold">RECONCILED:</span>
                  <span className="text-teal-800 dark:text-teal-300 font-bold">{activeEvent.correctedTime}</span>
                </div>
              </div>

              <div>
                <span className="text-slate-500 dark:text-slate-500 block text-[10px] uppercase">Camera Location & Zone:</span>
                <span className="text-slate-800 dark:text-slate-200 font-medium">{activeEvent.camera} &bull; {activeEvent.zone}</span>
              </div>

              <div>
                <span className="text-slate-500 dark:text-slate-500 block text-[10px] uppercase">Confidence Metric:</span>
                <div className="flex items-center space-x-2 mt-1">
                  <div className="flex-1 bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div className="bg-teal-600 dark:bg-teal-400 h-2 rounded-full" style={{ width: `${activeEvent.confidence * 100}%` }}></div>
                  </div>
                  <span className="text-teal-700 dark:text-teal-400 font-bold">{(activeEvent.confidence * 100).toFixed(1)}%</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-500 block text-[10px] uppercase">Source Evidence File:</span>
                <span className="text-slate-700 dark:text-slate-300 text-[11px] truncate block">{activeEvent.sourceVideo}</span>
              </div>
            </div>
          </div>

          {/* Quick Event Selector */}
          <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm">
            <h3 className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400 mb-3">Jump to Incident Milestones</h3>
            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {events.map((evt) => (
                <button
                  key={evt.id}
                  onClick={() => setSelectedEvent(evt)}
                  className={`w-full text-left p-2.5 rounded-lg text-xs font-mono transition-all flex items-center justify-between ${
                    evt.id === activeEvent.id
                      ? 'bg-teal-50 dark:bg-teal-950 border border-teal-300 dark:border-teal-500/50 text-teal-900 dark:text-teal-200 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="font-bold">{evt.camera}</span>
                    <span className="truncate max-w-[140px]">{evt.type}</span>
                  </div>
                  <span className="text-[10px] text-teal-700 dark:text-teal-400 font-medium">{evt.correctedTime.split('T')[1]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
