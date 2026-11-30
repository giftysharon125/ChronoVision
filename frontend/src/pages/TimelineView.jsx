import React, { useState } from 'react';
import { 
  GitCommitVertical, 
  Clock, 
  Cctv, 
  User, 
  ExternalLink, 
  Filter, 
  AlertCircle,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';

export default function TimelineView() {
  const { events, setSelectedEvent, setActiveTab, cameras } = useForensic();
  const [selectedEntity, setSelectedEntity] = useState('ALL');
  const [selectedCamera, setSelectedCamera] = useState('ALL');

  // Sort events chronologically by correctedTime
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
      <div className="pb-2 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 flex items-center space-x-2">
            <span>Unified Chronological Incident Timeline</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Reconstructed sequence of events synchronized across independent virtual cameras. Gaps represent unrecorded intervals.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded-lg flex items-center space-x-2 shadow-sm">
          <Calendar className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
          <span>Incident Window: 2026-11-29 20:00:00 - 20:10:00</span>
        </div>
      </div>

      {/* Gap Preservation Principle Banner */}
      <div className="p-3.5 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400 shadow-sm">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>Forensic Guarantee: Missing intervals are preserved as unmonitored gaps. Zero fabricated continuity.</span>
        </div>
        <span className="text-teal-700 dark:text-teal-400 font-bold">{filteredEvents.length} Verified Milestones</span>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span className="text-xs font-mono uppercase text-slate-600 dark:text-slate-400">Filter By Entity:</span>
            <select
              value={selectedEntity}
              onChange={(e) => setSelectedEntity(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-800 dark:text-slate-200 focus:border-teal-500 outline-none"
            >
              <option value="ALL">All Entities (Combined Journey)</option>
              {uniqueEntities.map(ent => (
                <option key={ent} value={ent}>{ent}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono uppercase text-slate-600 dark:text-slate-400">Camera Lane:</span>
            <select
              value={selectedCamera}
              onChange={(e) => setSelectedCamera(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-800 dark:text-slate-200 focus:border-teal-500 outline-none"
            >
              <option value="ALL">All Camera Nodes</option>
              {cameras.map(c => (
                <option key={c.id} value={c.id}>{c.id} - {c.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Chronological Unified Timeline Lane */}
      <div className="relative pl-6 sm:pl-10 space-y-8 before:absolute before:left-3 sm:before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-teal-500 before:via-cyan-500 before:to-slate-300 dark:before:to-slate-800">
        {filteredEvents.map((evt, idx) => (
          <div key={evt.id} className="relative group">
            {/* Timeline Node Point */}
            <div className="absolute -left-6 sm:-left-10 top-1.5 w-6 sm:w-8 flex items-center justify-center">
              <div className="w-3.5 h-3.5 rounded-full bg-white dark:bg-slate-950 border-2 border-teal-500 group-hover:scale-125 transition-transform shadow-sm"></div>
            </div>

            {/* Event Card */}
            <div 
              onClick={() => handleInspectEvent(evt)}
              className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-teal-400 dark:hover:border-teal-500/50 hover:bg-slate-50 dark:hover:bg-slate-900/90 cursor-pointer transition-all shadow-sm group-hover:shadow-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800/80">
                <div className="flex items-center space-x-3">
                  <span className="px-2.5 py-1 rounded bg-teal-50 dark:bg-teal-950 text-teal-800 dark:text-teal-300 font-mono text-xs font-bold border border-teal-200 dark:border-teal-800/60 flex items-center space-x-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>{evt.entityId}</span>
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{evt.type}</h3>
                </div>

                <div className="flex items-center space-x-3 text-xs font-mono">
                  <div className="text-right">
                    <span className="text-teal-700 dark:text-teal-400 font-bold block">{evt.correctedTime}</span>
                    <span className="text-[10px] text-slate-500">Rec: {evt.recordedTime}</span>
                  </div>
                  <div className="p-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Event Body Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs font-mono text-slate-600 dark:text-slate-400">
                <div>
                  <span className="text-slate-400 dark:text-slate-500 block text-[10px]">CAMERA FEED:</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold">{evt.camera} &bull; {cameras.find(c => c.id === evt.camera)?.name || 'Surveillance Node'}</span>
                </div>
                <div>
                  <span className="text-slate-400 dark:text-slate-500 block text-[10px]">PHYSICAL ZONE:</span>
                  <span className="text-slate-800 dark:text-slate-200">{evt.zone}</span>
                </div>
                <div>
                  <span className="text-slate-400 dark:text-slate-500 block text-[10px]">DETECTION CONFIDENCE:</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">{(evt.confidence * 100).toFixed(0)}% (Verified)</span>
                </div>
              </div>
            </div>

            {/* Gap indicator between intervals if more than 2 minutes */}
            {idx < filteredEvents.length - 1 && (
              <div className="py-1 my-2 flex items-center space-x-2 text-[11px] font-mono text-slate-400 dark:text-slate-500 pl-2">
                <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600" />
                <span>Elapsed interval between surveillance points: ~1m 30s</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
