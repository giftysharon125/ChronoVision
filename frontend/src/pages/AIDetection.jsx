import React, { useState } from 'react';
import { 
  ScanEye, 
  UserCheck, 
  Sliders, 
  ShieldCheck, 
  Info, 
  Maximize2,
  Tag,
  Crosshair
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
      <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 flex items-center space-x-2">
          <span>AI Vision Detection & Intra-Video Tracking</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          YOLOv8 deep learning person bounding box inference combined with ByteTrack intra-camera trajectory association.
        </p>
      </div>

      {/* Forensic Distinction Notice */}
      <div className="p-4 rounded-xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800/40 text-teal-900 dark:text-teal-200 text-xs flex items-start space-x-3 shadow-sm">
        <Info className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <span className="font-semibold text-teal-950 dark:text-teal-300">Intra-Camera vs Cross-Camera Tracking Architecture: </span>
          ByteTrack maintains continuous trajectory tracking IDs (e.g. Track #1) exclusively <em>within</em> the coordinate space of a single video stream. Cross-camera identity reconciliation requires appearance-based feature embeddings (Re-ID), avoiding false continuity assumptions across disparate camera lenses.
        </div>
      </div>

      {/* Control Bar: Confidence Threshold & Filter */}
      <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Sliders className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span className="text-xs font-mono uppercase text-slate-600 dark:text-slate-400">Min Detection Confidence:</span>
            <span className="text-xs font-mono font-bold text-teal-700 dark:text-teal-300">{(confThreshold * 100).toFixed(0)}%</span>
          </div>
          <input 
            type="range" 
            min="0.50" 
            max="0.99" 
            step="0.01" 
            value={confThreshold} 
            onChange={(e) => setConfThreshold(parseFloat(e.target.value))}
            className="w-36 accent-teal-600 cursor-pointer"
          />
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono uppercase text-slate-600 dark:text-slate-400">Camera Filter:</span>
          <select 
            value={selectedCamFilter}
            onChange={(e) => setSelectedCamFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-800 dark:text-slate-200 focus:border-teal-500 outline-none"
          >
            <option value="ALL">All Cameras ({cameras.length})</option>
            {cameras.map(c => (
              <option key={c.id} value={c.id}>{c.id} - {c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Detection Cards Grid with Visual Bounding Box Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {filteredEvents.map((evt) => (
          <div key={evt.id} className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden hover:border-slate-300 dark:hover:border-slate-700 transition-all shadow-sm">
            {/* Visual Simulated Frame with Canvas Overlay */}
            <div className="relative h-56 bg-slate-950 flex items-center justify-center border-b border-slate-200 dark:border-slate-800 overflow-hidden">
              {/* Grid texture for surveillance aesthetic */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b20_1px,transparent_1px),linear-gradient(to_bottom,#1e293b20_1px,transparent_1px)] bg-[size:24px_24px]"></div>
              
              {/* Surveillance OSD Header */}
              <div className="absolute top-2 left-3 right-3 flex justify-between items-center text-[10px] font-mono text-teal-300 z-10">
                <span className="bg-slate-950/80 px-2 py-0.5 rounded border border-teal-500/30 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
                  <span>FEED: {evt.camera}</span>
                </span>
                <span className="bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800 text-slate-300">
                  {evt.correctedTime} (UTC)
                </span>
              </div>

              {/* Bounding Box Graphic */}
              <div 
                className="absolute border-2 border-teal-400 bg-teal-500/15 rounded flex flex-col justify-between p-1 shadow-[0_0_15px_rgba(20,184,166,0.25)]"
                style={{
                  top: '20%',
                  left: '30%',
                  width: '38%',
                  height: '65%'
                }}
              >
                <div className="bg-teal-500 text-slate-950 text-[10px] font-mono font-bold px-1.5 py-0.2 rounded w-fit flex items-center space-x-1">
                  <Crosshair className="w-2.5 h-2.5" />
                  <span>person #1 ({(evt.confidence * 100).toFixed(0)}%)</span>
                </div>
                <div className="text-[9px] font-mono text-teal-300 bg-slate-950/80 px-1 py-0.2 rounded self-end">
                  ByteTrack: ID-104
                </div>
              </div>

              {/* Crosshair Center */}
              <div className="text-slate-600 font-mono text-xs select-none">
                SIMULATED CCTV SENSOR FRAME [1080p]
              </div>
            </div>

            {/* Event Metadata */}
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono font-bold text-teal-700 dark:text-teal-400">{evt.id}</span>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200">{evt.type}</h3>
                </div>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300">
                  Entity: {evt.entityId}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-slate-400 dark:text-slate-500 block text-[10px]">ZONE / LOCATION:</span>
                  <span className="text-slate-800 dark:text-slate-200 font-medium">{evt.zone}</span>
                </div>
                <div>
                  <span className="text-slate-400 dark:text-slate-500 block text-[10px]">DETECTION CONFIDENCE:</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">{(evt.confidence * 100).toFixed(1)}% (High)</span>
                </div>
                <div>
                  <span className="text-slate-400 dark:text-slate-500 block text-[10px]">RECORDED TIMESTAMP:</span>
                  <span className="text-slate-700 dark:text-slate-300">{evt.recordedTime}</span>
                </div>
                <div>
                  <span className="text-slate-400 dark:text-slate-500 block text-[10px]">SOURCE CONTAINER:</span>
                  <span className="text-slate-700 dark:text-slate-300 truncate">{evt.sourceVideo}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
