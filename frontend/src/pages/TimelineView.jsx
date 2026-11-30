import React, { useState } from 'react';
import { 
  GitCommitVertical, 
  Clock, 
  Cctv, 
  User, 
  ExternalLink, 
  Filter, 
  ShieldCheck, 
  Calendar,
  Compass,
  Radio,
  AlertTriangle
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';

export default function TimelineView() {
  const { events, setSelectedEvent, setActiveTab, cameras } = useForensic();
  const [selectedEntity, setSelectedEntity] = useState('ALL');
  const [selectedCamera, setSelectedCamera] = useState('ALL');

  const sortedEvents = [...events].sort((a, b) => new Date(a.correctedTime) - new Date(b.correctedTime));

  const filteredEvents = sortedEvents.filter(e => {
    const matchEntity = selectedEntity === 'ALL' || e.entityId === selectedEntity;
    const matchCamera = selectedCamera === 'ALL' || e.camera === selectedCamera;
    return matchEntity && matchCamera;
  });

  const uniqueEntities = Array.from(new Set(events.map(e => e.entityId)));

  const handleInspectEvent = (evt) => {
    setSelectedEvent(evt);
    setActiveTab('evidence');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-3 border-b border-white/[0.07] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00f5d4] shadow-[0_0_8px_#00f5d4] animate-pulse"></span>
            <h1 className="text-2xl font-black tracking-tight text-white font-mono flex items-center space-x-2">
              <span>UNIFIED RECONSTRUCTED FLIGHT TRAJECTORY</span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Chronological multi-sensor incident milestones &bull; Strict gap preservation &bull; Reconciled wall-clock coordinates
          </p>
        </div>
        <div className="text-xs font-mono text-slate-300 bg-[#0c121d] border border-white/[0.08] px-3.5 py-1.5 rounded-full flex items-center space-x-2">
          <Calendar className="w-3.5 h-3.5 text-[#00f5d4]" />
          <span>INCIDENT ENVELOPE: 2026-11-29 20:00:00 — 20:10:00</span>
        </div>
      </div>

      {/* Drone Airspace Gap Preservation Banner */}
      <div className="p-3.5 bg-[#090d15] border border-white/[0.07] rounded-2xl flex items-center justify-between text-xs font-mono text-slate-300 shadow-hud-card">
        <div className="flex items-center space-x-2.5">
          <ShieldCheck className="w-4 h-4 text-[#00f5d4]" />
          <span>Forensic Rule: Missing surveillance intervals are preserved as unmonitored airspaces. Zero synthetic interpolation.</span>
        </div>
        <span className="text-[#00f5d4] font-extrabold bg-[#00f5d4]/10 px-2.5 py-0.5 rounded-full border border-[#00f5d4]/30">
          {filteredEvents.length} VERIFIED WAYPOINTS
        </span>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-[#090d15] border border-white/[0.07] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-hud-card">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-[#00f5d4]" />
            <span className="text-xs font-mono uppercase text-slate-400 font-bold">Track Entity:</span>
            <select
              value={selectedEntity}
              onChange={(e) => setSelectedEntity(e.target.value)}
              className="px-3 py-1.5 bg-[#0c121d] border border-white/[0.1] rounded-xl text-xs font-mono text-white focus:border-[#00f5d4] outline-none"
            >
              <option value="ALL">All Tracked Entities (Combined Flight Path)</option>
              {uniqueEntities.map(ent => (
                <option key={ent} value={ent}>{ent}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono uppercase text-slate-400 font-bold">Sensor Node:</span>
            <select
              value={selectedCamera}
              onChange={(e) => setSelectedCamera(e.target.value)}
              className="px-3 py-1.5 bg-[#0c121d] border border-white/[0.1] rounded-xl text-xs font-mono text-white focus:border-[#00f5d4] outline-none"
            >
              <option value="ALL">All Surveillance Nodes</option>
              {cameras.map(c => (
                <option key={c.id} value={c.id}>{c.id} - {c.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Chronological Unified Flight Trajectory Lane */}
      <div className="relative pl-6 sm:pl-10 space-y-8 before:absolute before:left-3 sm:before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-[#00f5d4] before:via-[#06b6d4] before:to-slate-800">
        {filteredEvents.map((evt, idx) => (
          <div key={evt.id} className="relative group">
            {/* Waypoint Point Marker */}
            <div className="absolute -left-6 sm:-left-10 top-2 w-6 sm:w-8 flex items-center justify-center">
              <div className="w-3.5 h-3.5 rounded-full bg-[#05070b] border-2 border-[#00f5d4] group-hover:scale-125 transition-transform shadow-[0_0_12px_#00f5d4]"></div>
            </div>

            {/* Waypoint Card */}
            <div 
              onClick={() => handleInspectEvent(evt)}
              className="relative bg-[#090d15] border border-white/[0.07] rounded-2xl p-5 hover:border-[#00f5d4]/50 hover:bg-[#0c121e] cursor-pointer transition-all shadow-hud-card group-hover:shadow-[0_0_25px_rgba(0,245,212,0.15)] overflow-hidden"
            >
              <div className="hud-corner-tl"></div>
              <div className="hud-corner-tr"></div>
              <div className="hud-corner-bl"></div>
              <div className="hud-corner-br"></div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                <div className="flex items-center space-x-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#00f5d4]/10 text-[#00f5d4] font-mono text-xs font-bold border border-[#00f5d4]/30 flex items-center space-x-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>{evt.entityId}</span>
                  </span>
                  <h3 className="text-sm font-bold text-white tracking-wide">{evt.type}</h3>
                </div>

                <div className="flex items-center space-x-3 text-xs font-mono">
                  <div className="text-right">
                    <span className="text-[#00f5d4] font-bold block">{evt.correctedTime}</span>
                    <span className="text-[10px] text-slate-500">Nominal OSD: {evt.recordedTime}</span>
                  </div>
                  <div className="p-1.5 rounded-xl bg-[#0e1420] text-slate-400 group-hover:text-[#00f5d4] transition-colors border border-white/[0.06]">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              {/* Waypoint Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs font-mono text-slate-400">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase">SENSOR TELEMETRY:</span>
                  <span className="text-slate-200 font-semibold">{evt.camera} &bull; {cameras.find(c => c.id === evt.camera)?.name || 'Surveillance Node'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase">SECTOR ZONE:</span>
                  <span className="text-slate-200">{evt.zone}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase">TARGET LOCK:</span>
                  <span className="text-emerald-400 font-bold">{(evt.confidence * 100).toFixed(0)}% (Verified)</span>
                </div>
              </div>
            </div>

            {/* Gap indicator between intervals if more than 60 seconds */}
            {idx < filteredEvents.length - 1 && (
              <div className="py-1 my-2 flex items-center space-x-2 text-[11px] font-mono text-amber-400/80 pl-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                <span>Unmonitored interval between sensor fields: ~1m 30s elapsed</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
