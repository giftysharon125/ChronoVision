import React, { useState } from 'react';
import { 
  ScanEye, 
  UserCheck, 
  Sliders, 
  ShieldCheck, 
  Info, 
  Crosshair,
  Compass,
  Radio,
  Layers
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';

export default function AIDetection() {
  const { events, cameras } = useForensic();
  const [confThreshold, setConfThreshold] = useState(0.85);
  const [selectedCamFilter, setSelectedCamFilter] = useState('ALL');

  const filteredEvents = events.filter(e => {
    const matchConf = e.confidence >= confThreshold;
    const matchCam = selectedCamFilter === 'ALL' || e.camera === selectedCamFilter;
    return matchConf && matchCam;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-3 border-b border-white/[0.07] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00f5d4] shadow-[0_0_8px_#00f5d4] animate-pulse"></span>
            <h1 className="text-2xl font-black tracking-tight text-white font-mono flex items-center space-x-2">
              <span>TARGET ACQUISITION & INTRA-CAMERA TRACKING</span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            YOLOv8 deep learning bounding box inference &bull; ByteTrack intra-camera continuous trajectory association
          </p>
        </div>
      </div>

      {/* Forensic Distinction Notice */}
      <div className="p-4 rounded-2xl bg-[#090d15] border border-white/[0.07] text-slate-300 text-xs flex items-start space-x-3 shadow-hud-card">
        <Info className="w-5 h-5 text-[#00f5d4] flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed font-mono text-[11px]">
          <span className="font-bold text-[#00f5d4]">DRONE TELEMETRY LOGIC: </span>
          ByteTrack maintains trajectory IDs exclusively within a single camera's frame bounds. Cross-sensor target identity is reconciled via appearance embeddings (Re-ID), avoiding false continuity assumptions across disparate optical perspectives.
        </div>
      </div>

      {/* Control Bar: Precision Threshold & Sensor Filter */}
      <div className="bg-[#090d15] border border-white/[0.07] rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-hud-card">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 font-mono text-xs">
            <Sliders className="w-4 h-4 text-[#00f5d4]" />
            <span className="text-slate-400 uppercase font-bold">Lock-On Threshold:</span>
            <span className="font-bold text-[#00f5d4]">{(confThreshold * 100).toFixed(0)}%</span>
          </div>
          <input 
            type="range" 
            min="0.50" 
            max="0.99" 
            step="0.01" 
            value={confThreshold} 
            onChange={(e) => setConfThreshold(parseFloat(e.target.value))}
            className="w-36 accent-[#00f5d4] cursor-pointer"
          />
        </div>

        <div className="flex items-center space-x-2 font-mono text-xs">
          <span className="text-slate-400 uppercase font-bold">Sensor Node:</span>
          <select 
            value={selectedCamFilter}
            onChange={(e) => setSelectedCamFilter(e.target.value)}
            className="px-3.5 py-1.5 bg-[#0c121d] border border-white/[0.1] rounded-xl text-xs font-mono text-white focus:border-[#00f5d4] outline-none"
          >
            <option value="ALL">All Sensors ({cameras.length})</option>
            {cameras.map(c => (
              <option key={c.id} value={c.id}>{c.id} - {c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Target Lock Feed Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEvents.map((evt) => (
          <div key={evt.id} className="relative bg-[#090d15] border border-white/[0.08] rounded-2xl overflow-hidden hover:border-[#00f5d4]/40 transition-all shadow-hud-card">
            {/* Visual Simulated Frame with Drone Reticle HUD */}
            <div className="relative h-60 bg-[#04060a] flex items-center justify-center border-b border-white/[0.07] overflow-hidden select-none">
              <div className="hud-corner-tl m-2"></div>
              <div className="hud-corner-tr m-2"></div>
              <div className="hud-corner-bl m-2"></div>
              <div className="hud-corner-br m-2"></div>

              {/* Surveillance OSD Header */}
              <div className="absolute top-3 left-4 right-4 flex justify-between items-center text-[10px] font-mono text-[#00f5d4] z-10">
                <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-[#00f5d4]/30 flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff3366] animate-ping"></span>
                  <span className="font-bold">SENSOR: {evt.camera}</span>
                </span>
                <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 text-slate-300 font-bold">
                  {evt.correctedTime}
                </span>
              </div>

              {/* Target Bounding Box Overlay */}
              <div 
                className="absolute border-2 border-[#00f5d4] bg-[#00f5d4]/10 rounded-lg flex flex-col justify-between p-1.5 shadow-[0_0_20px_rgba(0,245,212,0.3)]"
                style={{
                  top: '18%',
                  left: '32%',
                  width: '36%',
                  height: '68%'
                }}
              >
                <div className="bg-[#00f5d4] text-slate-950 text-[10px] font-mono font-black px-1.5 py-0.5 rounded w-fit flex items-center space-x-1">
                  <Crosshair className="w-3 h-3" />
                  <span>TARGET #1 [{(evt.confidence * 100).toFixed(0)}%]</span>
                </div>
                <div className="text-[9px] font-mono text-[#00f5d4] bg-black/85 px-1.5 py-0.5 rounded self-end font-bold border border-[#00f5d4]/30">
                  ByteTrack: ID-104
                </div>
              </div>

              {/* Drone Sensor Watermark */}
              <div className="text-slate-700 font-mono text-xs tracking-wider">
                TACTICAL CCTV SENSOR [1080p // 30 FPS]
              </div>
            </div>

            {/* Target Metadata Card Footer */}
            <div className="p-5 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-extrabold text-[#00f5d4]">{evt.id}</span>
                  <h3 className="text-sm font-bold text-white tracking-wide">{evt.type}</h3>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#00f5d4]/10 border border-[#00f5d4]/30 text-[#00f5d4]">
                  Target: {evt.entityId}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-slate-400 bg-[#0c121e] p-3 rounded-xl border border-white/[0.06] text-[11px]">
                <div>
                  <span className="text-slate-500 block text-[9px]">ZONE / LOCATION:</span>
                  <span className="text-white font-semibold">{evt.zone}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px]">TARGET ACQUISITION:</span>
                  <span className="text-emerald-400 font-bold">{(evt.confidence * 100).toFixed(1)}% (LOCK)</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px]">RECORDED OSD:</span>
                  <span className="text-slate-300">{evt.recordedTime}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[9px]">PAYLOAD REFERENCE:</span>
                  <span className="text-slate-300 truncate">{evt.sourceVideo}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
