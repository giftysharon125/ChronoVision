import React, { useState } from 'react';
import { 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Layers, 
  HelpCircle,
  Cpu
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';

export default function ClockSync() {
  const { cameras, updateCameraOffset, events } = useForensic();
  const [activeSyncTab, setActiveSyncTab] = useState('manual');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 flex items-center space-x-2">
          <span>Multi-Camera Clock Synchronization Engine</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Reconcile disparate camera clocks using verified clock offsets to build a unified chronological forensic timeline.
        </p>
      </div>

      {/* Synchronization Formula Banner */}
      <div className="bg-white dark:bg-[#0f172a] border border-teal-300 dark:border-teal-500/30 rounded-xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-mono font-semibold text-teal-700 dark:text-teal-400 uppercase tracking-wider">
              Core Forensic Reconcile Formula
            </span>
            <div className="text-xl font-mono font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-3">
              <span className="text-teal-600 dark:text-teal-400">T_corrected</span>
              <span className="text-slate-400 dark:text-slate-500">=</span>
              <span className="text-cyan-700 dark:text-cyan-300">T_recorded</span>
              <span className="text-slate-400 dark:text-slate-500">-</span>
              <span className="text-amber-600 dark:text-amber-400">Clock_Offset</span>
            </div>
          </div>
          <div className="text-xs font-mono text-slate-600 dark:text-slate-400 max-w-md bg-slate-50 dark:bg-slate-900/90 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
            <span className="text-teal-700 dark:text-teal-300 font-semibold">Forensic Ground-Truth Rule: </span>
            Offsets are preserved non-destructively. Original metadata remains untampered in video stream index while all chronological queries execute against reconciled wall-clock coordinates.
          </div>
        </div>
      </div>

      {/* Tab Navigation: Manual Calibration vs Auto Alignment Roadmap */}
      <div className="flex space-x-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveSyncTab('manual')}
          className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-colors ${
            activeSyncTab === 'manual'
              ? 'bg-teal-50 dark:bg-teal-950 text-teal-800 dark:text-teal-300 border border-teal-300 dark:border-teal-500/40 shadow-sm'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Ground-Truth Offset Calibration
        </button>
        <button
          onClick={() => setActiveSyncTab('auto')}
          className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-colors flex items-center space-x-1.5 ${
            activeSyncTab === 'auto'
              ? 'bg-teal-50 dark:bg-teal-950 text-teal-800 dark:text-teal-300 border border-teal-300 dark:border-teal-500/40 shadow-sm'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
          <span>Visual Event Auto-Sync (Future Extension)</span>
        </button>
      </div>

      {activeSyncTab === 'manual' ? (
        <div className="space-y-6">
          {/* Side-by-side Camera Reconciled Times Table */}
          <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
              <div>
                <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider font-mono">
                  Virtual Camera Node Time Delta Calibration
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Adjust camera clock offsets and observe instant timestamp reconciliation</p>
              </div>
              <span className="text-xs font-mono text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 px-2.5 py-1 rounded-full flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Active Synchronization Model</span>
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-50 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-3">Camera Node</th>
                    <th className="px-6 py-3">Recorded Time (Original)</th>
                    <th className="px-6 py-3">Clock Offset (&Delta; t)</th>
                    <th className="px-6 py-3 text-teal-700 dark:text-teal-400">Reconciled Time (Corrected)</th>
                    <th className="px-6 py-3">Sync Confidence</th>
                    <th className="px-6 py-3">Adjustment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-slate-700 dark:text-slate-300">
                  {cameras.map((cam) => {
                    const recDate = new Date(cam.recordedStart || '2026-11-29T20:00:00');
                    const corrDate = new Date(recDate.getTime() - (cam.clockOffsetSec * 1000));

                    return (
                      <tr key={cam.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                        <td className="px-6 py-4">
                          <span className="font-bold text-slate-900 dark:text-slate-100">{cam.id}</span>
                          <span className="block text-[11px] text-slate-500">{cam.name}</span>
                        </td>
                        <td className="px-6 py-4 font-mono text-slate-600 dark:text-slate-300">
                          {cam.recordedStart ? cam.recordedStart.replace('T', ' ') : '2026-11-29 20:00:00'}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-0.5 rounded font-bold ${
                            cam.clockOffsetSec > 0 ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800' :
                            cam.clockOffsetSec < 0 ? 'bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-800' :
                            'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                          }`}>
                            {cam.clockOffsetSec > 0 ? `+${cam.clockOffsetSec}s` : `${cam.clockOffsetSec}s`}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-mono font-bold text-teal-700 dark:text-teal-300">
                          {corrDate.toISOString().replace('T', ' ').substring(0, 19)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-teal-600 dark:bg-teal-400 h-1.5 rounded-full" style={{ width: '100%' }}></div>
                            </div>
                            <span className="text-teal-700 dark:text-teal-400 font-bold">100% (Truth)</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <input
                              type="number"
                              step="0.5"
                              value={cam.clockOffsetSec}
                              onChange={(e) => updateCameraOffset(cam.id, e.target.value)}
                              className="w-20 px-2 py-1 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded text-slate-900 dark:text-slate-100 font-mono text-xs focus:border-teal-500 outline-none"
                            />
                            <span className="text-slate-500 text-[11px]">sec</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Event-Level Offset Demonstration */}
          <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider font-mono mb-3">
              Event Timestamps: Recorded vs Reconciled Side-by-Side
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {events.map((evt) => (
                <div key={evt.id} className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-lg text-xs space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-mono font-bold text-teal-700 dark:text-teal-400">{evt.id} &bull; {evt.camera}</span>
                    <span className="text-slate-600 dark:text-slate-400 font-medium">{evt.type}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[11px] pt-1 border-t border-slate-200 dark:border-slate-800">
                    <div>
                      <span className="text-slate-500 block text-[10px]">RECORDED (UNSYNCED):</span>
                      <span className="text-slate-700 dark:text-slate-300">{evt.recordedTime}</span>
                    </div>
                    <div>
                      <span className="text-teal-700 dark:text-teal-500 block text-[10px] font-semibold">RECONCILED (CORRECTED):</span>
                      <span className="text-teal-800 dark:text-teal-300 font-bold">{evt.correctedTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Future Extension Roadmap: Visual Event Auto-Sync */
        <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center space-x-3 text-cyan-700 dark:text-cyan-400">
            <Cpu className="w-6 h-6" />
            <h2 className="text-base font-bold uppercase font-mono">
              Automatic Synchronization Architecture (Visual Co-Occurrence)
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            In surveillance environments without NTP or PTP hardware time synchronization, ChronoVision's future phase supports automatic offset estimation by cross-correlating visual flashes, door transitions, lighting switches, or re-identified person transitions across overlapping camera views.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs space-y-2">
              <span className="font-mono text-cyan-700 dark:text-cyan-400 font-bold">Phase A: Common Visual Flash</span>
              <p className="text-slate-600 dark:text-slate-400 text-[11px]">
                Detect simultaneous scene brightness spikes across cameras (e.g. car headlights or camera flash) to solve offset via cross-correlation.
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs space-y-2">
              <span className="font-mono text-teal-700 dark:text-teal-400 font-bold">Phase B: Person Cross-Boundary Transition</span>
              <p className="text-slate-600 dark:text-slate-400 text-[11px]">
                Calculate transit time bounds between Exit Cam 1 and Entry Cam 2 to constrain clock offset intervals automatically.
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs space-y-2">
              <span className="font-mono text-amber-700 dark:text-amber-400 font-bold">Phase C: Bayesian Offset Optimization</span>
              <p className="text-slate-600 dark:text-slate-400 text-[11px]">
                Global maximum likelihood estimator minimizing transit violations across all N virtual camera nodes.
              </p>
            </div>
          </div>

          <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs rounded-lg font-mono">
            <strong>Transparency Notice: </strong> Current production build operates in Ground-Truth Mode using verified simulated camera offsets to ensure non-hallucinated forensic integrity.
          </div>
        </div>
      )}
    </div>
  );
}
