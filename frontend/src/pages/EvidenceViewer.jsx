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
  Compass, 
  Wifi, 
  Maximize2,
  Sliders,
  Layers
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
      <div className="pb-3 border-b border-white/[0.07] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff3366] animate-ping"></span>
            <h1 className="text-2xl font-black tracking-tight text-white font-mono flex items-center space-x-2">
              <span>SENSOR VIEWFINDER // HUD PLAYBACK</span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Frame-accurate target lock-on &bull; Unified timeline synchronization &bull; Reconciled wall-clock coordinate projection
          </p>
        </div>
        <div className="text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3.5 py-1.5 rounded-full flex items-center space-x-2 shadow-[0_0_12px_rgba(16,185,129,0.15)]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>CHAIN-OF-CUSTODY VERIFIED</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Drone HUD Viewport */}
        <div className="lg:col-span-8 bg-[#090d15] border border-white/[0.08] rounded-2xl overflow-hidden flex flex-col shadow-hud-card relative">
          {/* Top Video Telemetry Bar */}
          <div className="px-5 py-2.5 bg-[#070a10] border-b border-white/[0.08] flex items-center justify-between font-mono text-xs">
            <div className="flex items-center space-x-3">
              <span className="flex items-center space-x-1.5 text-[#ff3366] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#ff3366] animate-pulse"></span>
                <span>REC LIVE</span>
              </span>
              <span className="text-slate-500">|</span>
              <span className="font-bold text-white tracking-wider">FEED [{activeEvent.camera}]</span>
              <span className="text-slate-400">&bull; {camInfo?.name || 'SURVEILLANCE NODE'}</span>
            </div>
            <div className="text-[#00f5d4] font-bold tracking-wider">
              RECONCILED: {activeEvent.correctedTime}
            </div>
          </div>

          {/* Video Viewport with Drone HUD Reticles */}
          <div className="relative aspect-video bg-[#04060a] flex items-center justify-center overflow-hidden border-b border-white/[0.08] select-none">
            {/* Viewfinder Corner Brackets */}
            <div className="hud-corner-tl m-3"></div>
            <div className="hud-corner-tr m-3"></div>
            <div className="hud-corner-bl m-3"></div>
            <div className="hud-corner-br m-3"></div>

            {/* Tactical Drone HUD Telemetry Overlays */}
            <div className="absolute top-5 left-5 z-20 font-mono text-[11px] text-[#00f5d4] bg-black/60 backdrop-blur-md px-3.5 py-2 rounded-xl border border-[#00f5d4]/20 space-y-0.5">
              <div className="font-bold tracking-wide">CAM: {activeEvent.camera} [{camInfo?.resolution || '1080p'}]</div>
              <div className="text-slate-400 text-[10px]">RECORDED OSD: {activeEvent.recordedTime}</div>
              <div className="text-emerald-400 font-bold text-[10px]">T_CORR: {activeEvent.correctedTime}</div>
            </div>

            <div className="absolute top-5 right-5 z-20 font-mono text-[11px] text-slate-300 bg-black/60 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 space-y-0.5 text-right">
              <div className="text-amber-400 font-bold">DRIFT: {camInfo?.clockOffsetSec > 0 ? `+${camInfo?.clockOffsetSec}s` : `${camInfo?.clockOffsetSec}s`}</div>
              <div className="text-slate-500 text-[10px]">FPS: 30.0 LOCK</div>
            </div>

            {/* Drone Horizon / Reticle Center Marks */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30">
              <div className="w-16 h-16 border border-white/40 rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-[#00f5d4] rounded-full"></div>
              </div>
              <div className="absolute w-32 h-px bg-white/30"></div>
              <div className="absolute h-32 w-px bg-white/30"></div>
            </div>

            {/* Target Lock-On Bounding Box Overlay */}
            <div 
              className="absolute border-2 border-[#00f5d4] bg-[#00f5d4]/10 rounded-lg z-20 flex flex-col justify-between p-2 shadow-[0_0_25px_rgba(0,245,212,0.35)] transition-all"
              style={{
                top: '24%',
                left: '34%',
                width: '32%',
                height: '60%'
              }}
            >
              {/* Target lock banner */}
              <div className="bg-[#00f5d4] text-slate-950 text-[10px] font-mono font-black px-2 py-0.5 rounded w-fit flex items-center space-x-1 shadow-md">
                <Crosshair className="w-3 h-3" />
                <span>{activeEvent.entityId} [{(activeEvent.confidence * 100).toFixed(0)}% LOCK]</span>
              </div>
              <div className="text-[10px] font-mono text-[#00f5d4] bg-black/85 backdrop-blur-md px-2 py-0.5 rounded self-end border border-[#00f5d4]/40 font-bold">
                Zone: {activeEvent.zone}
              </div>
            </div>

            {/* Surveillance Sensor Placeholder Visual */}
            <div className="text-center font-mono text-xs text-slate-600 space-y-2 select-none">
              <Video className="w-12 h-12 mx-auto text-slate-700" />
              <div className="tracking-widest">DRONE TELEMETRY VIEWFINDER FEED</div>
              <div className="text-[10px] text-slate-600">Container: {activeEvent.sourceVideo}</div>
            </div>
          </div>

          {/* Tactical Player Controls Bar */}
          <div className="p-4 bg-[#070a10] flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2.5 rounded-xl bg-[#00f5d4] hover:bg-[#00f5d4]/90 text-slate-950 font-bold transition-all shadow-[0_0_15px_rgba(0,245,212,0.3)]"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
              <button 
                onClick={() => setCurrentTimeSec(0)}
                className="p-2.5 rounded-xl bg-[#0e1420] hover:bg-[#141d2e] text-slate-300 transition-all border border-white/[0.08]"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <div className="text-slate-300 pl-2">
                <span className="text-[#00f5d4] font-bold">00:00:{Math.floor(currentTimeSec).toString().padStart(2, '0')}</span> / {videoInfo?.duration || '00:05:00'}
              </div>
            </div>

            <div className="flex items-center space-x-3 text-slate-400">
              <span className="text-[11px] text-slate-500 uppercase">Playback Rate:</span>
              <span className="px-2.5 py-1 rounded-lg bg-[#0e1420] text-[#00f5d4] border border-[#00f5d4]/30 font-bold text-[10px]">
                1.0x (30 FPS)
              </span>
            </div>
          </div>
        </div>

        {/* Telemetry Inspector Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          {/* Target Metadata Card */}
          <div className="relative bg-[#090d15] border border-white/[0.08] rounded-2xl p-5 space-y-4 shadow-hud-card overflow-hidden">
            <div className="hud-corner-tl"></div>
            <div className="hud-corner-tr"></div>
            <div className="hud-corner-bl"></div>
            <div className="hud-corner-br"></div>

            <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
              <span className="text-xs font-mono font-extrabold text-[#00f5d4]">{activeEvent.id}</span>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#00f5d4]/10 border border-[#00f5d4]/30 text-[#00f5d4]">
                Target: {activeEvent.entityId}
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase">Incident Classification:</span>
                <span className="text-white font-bold text-sm tracking-wide">{activeEvent.type}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-[#0c121e] p-3 rounded-xl border border-white/[0.06]">
                <div>
                  <span className="text-slate-500 block text-[9px]">RECORDED (OSD):</span>
                  <span className="text-slate-300 text-[11px]">{activeEvent.recordedTime}</span>
                </div>
                <div>
                  <span className="text-[#00f5d4] block text-[9px] font-bold">RECONCILED:</span>
                  <span className="text-[#00f5d4] font-bold text-[11px]">{activeEvent.correctedTime}</span>
                </div>
              </div>

              <div>
                <span className="text-slate-500 block text-[10px] uppercase">Sensor Coordinates / Zone:</span>
                <span className="text-slate-200">{activeEvent.camera} &bull; {activeEvent.zone}</span>
              </div>

              <div>
                <span className="text-slate-500 block text-[10px] uppercase">Detection Confidence:</span>
                <div className="flex items-center space-x-2 mt-1.5">
                  <div className="flex-1 bg-[#0e1420] rounded-full h-2 overflow-hidden border border-white/[0.05]">
                    <div className="bg-[#00f5d4] h-2 rounded-full shadow-[0_0_8px_#00f5d4]" style={{ width: `${activeEvent.confidence * 100}%` }}></div>
                  </div>
                  <span className="text-[#00f5d4] font-bold">{(activeEvent.confidence * 100).toFixed(1)}%</span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/[0.07]">
                <span className="text-slate-500 block text-[10px] uppercase">Payload Storage Reference:</span>
                <span className="text-slate-300 text-[11px] truncate block">{activeEvent.sourceVideo}</span>
              </div>
            </div>
          </div>

          {/* Quick Mission Waypoint Selector */}
          <div className="relative bg-[#090d15] border border-white/[0.08] rounded-2xl p-4 shadow-hud-card">
            <h3 className="text-xs font-mono uppercase text-slate-400 mb-3 font-bold tracking-wider">Mission Waypoints</h3>
            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {events.map((evt) => (
                <button
                  key={evt.id}
                  onClick={() => setSelectedEvent(evt)}
                  className={`w-full text-left p-2.5 rounded-xl text-xs font-mono transition-all flex items-center justify-between ${
                    evt.id === activeEvent.id
                      ? 'bg-[#00f5d4]/15 border border-[#00f5d4]/50 text-[#00f5d4] shadow-[0_0_12px_rgba(0,245,212,0.15)]'
                      : 'bg-[#0c121e]/60 border border-white/[0.05] hover:border-white/[0.15] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="font-bold">{evt.camera}</span>
                    <span className="truncate max-w-[140px]">{evt.type}</span>
                  </div>
                  <span className="text-[10px] text-[#00f5d4] font-bold">{evt.correctedTime.split('T')[1]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
