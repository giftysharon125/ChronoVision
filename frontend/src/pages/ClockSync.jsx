import React, { useState } from 'react';
import { 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  SlidersHorizontal, 
  Compass, 
  Radio,
  Cpu
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';

export default function ClockSync() {
  const { cameras, updateCameraOffset, events } = useForensic();
  const [activeSyncTab, setActiveSyncTab] = useState('manual');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-3 border-b border-white/[0.07] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00f5d4] shadow-[0_0_8px_#00f5d4] animate-pulse"></span>
            <h1 className="text-2xl font-black tracking-tight text-white font-mono flex items-center space-x-2">
              <span>TEMPORAL SYNCHRONIZATION // CLOCK DRIFT ENGINE</span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Ground-truth calibration &bull; Automated time reconciliation: T_corrected = T_recorded - Clock_Offset
          </p>
        </div>
      </div>

      {/* Synchronization Formula Banner */}
      <div className="relative bg-[#090d15] border border-white/[0.08] rounded-2xl p-6 shadow-hud-card overflow-hidden">
        <div className="hud-corner-tl"></div>
        <div className="hud-corner-tr"></div>
        <div className="hud-corner-bl"></div>
        <div className="hud-corner-br"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-[#00f5d4] uppercase tracking-widest flex items-center space-x-2">
              <Compass className="w-3.5 h-3.5 text-[#00f5d4]" />
              <span>FORENSIC RECONCILE FORMULA</span>
            </span>
            <div className="text-xl font-mono font-black text-white flex items-center space-x-3 tracking-wide">
              <span className="text-[#00f5d4]">T_corrected</span>
              <span className="text-slate-600">=</span>
              <span className="text-cyan-300">T_recorded</span>
              <span className="text-slate-600">-</span>
              <span className="text-[#ffb703]">&Delta;t (Offset)</span>
            </div>
          </div>
          <div className="text-xs font-mono text-slate-400 max-w-md bg-[#0c121e] p-3.5 rounded-xl border border-white/[0.06]">
            <span className="text-[#00f5d4] font-bold">Drone Telemetry Precision: </span>
            Offsets are preserved non-destructively. Nominal video metadata remains intact while chronological trajectory aligns to true wall-clock coordinates.
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-2 border-b border-white/[0.07] pb-2 font-mono text-xs">
        <button
          onClick={() => setActiveSyncTab('manual')}
          className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider transition-all ${
            activeSyncTab === 'manual'
              ? 'bg-[#00f5d4]/15 text-[#00f5d4] border border-[#00f5d4]/40 shadow-[0_0_15px_rgba(0,245,212,0.15)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Ground-Truth Telemetry Calibration
        </button>
        <button
          onClick={() => setActiveSyncTab('auto')}
          className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center space-x-2 ${
            activeSyncTab === 'auto'
              ? 'bg-[#00f5d4]/15 text-[#00f5d4] border border-[#00f5d4]/40 shadow-[0_0_15px_rgba(0,245,212,0.15)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Visual Co-Occurrence Radar (Roadmap)</span>
        </button>
      </div>

      {activeSyncTab === 'manual' ? (
        <div className="space-y-6">
          {/* Side-by-side Camera Reconciled Times Table */}
          <div className="relative bg-[#090d15] border border-white/[0.08] rounded-2xl overflow-hidden shadow-hud-card">
            <div className="px-6 py-4 border-b border-white/[0.07] flex justify-between items-center font-mono">
              <div>
                <h2 className="text-xs font-bold text-white uppercase tracking-widest">
                  Sensor Drift Offset Calibration Matrix
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">Tune sensor clock offsets and observe instant cross-camera alignment</p>
              </div>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/40 px-3 py-1 rounded-full flex items-center space-x-1.5 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>GROUND-TRUTH ACTIVE</span>
              </span>
            </div>

            <div className="overflow-x-auto font-mono text-xs">
              <table className="w-full text-left">
                <thead className="bg-[#070a10] text-slate-400 uppercase tracking-widest text-[10px] border-b border-white/[0.07]">
                  <tr>
                    <th className="px-6 py-3.5">Sensor Node</th>
                    <th className="px-6 py-3.5">Recorded OSD Time</th>
                    <th className="px-6 py-3.5">Clock Drift (&Delta; t)</th>
                    <th className="px-6 py-3.5 text-[#00f5d4]">Reconciled Coordinates</th>
                    <th className="px-6 py-3.5">Sync Health</th>
                    <th className="px-6 py-3.5">Offset Tuning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05] text-slate-300">
                  {cameras.map((cam) => {
                    const recDate = new Date(cam.recordedStart || '2026-11-29T20:00:00');
                    const corrDate = new Date(recDate.getTime() - (cam.clockOffsetSec * 1000));

                    return (
                      <tr key={cam.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-6 py-4">
                          <span className="font-bold text-white">{cam.id}</span>
                          <span className="block text-[11px] text-slate-500">{cam.name}</span>
                        </td>
                        <td className="px-6 py-4 text-slate-400">
                          {cam.recordedStart ? cam.recordedStart.replace('T', ' ') : '2026-11-29 20:00:00'}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                            cam.clockOffsetSec > 0 ? 'bg-amber-950/80 text-[#ffb703] border border-amber-500/40' :
                            cam.clockOffsetSec < 0 ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/40' :
                            'bg-slate-800 text-slate-400'
                          }`}>
                            {cam.clockOffsetSec > 0 ? `+${cam.clockOffsetSec}s` : `${cam.clockOffsetSec}s`}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-bold text-[#00f5d4]">
                          {corrDate.toISOString().replace('T', ' ').substring(0, 19)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-[#0e1420] rounded-full h-1.5 overflow-hidden">
                              <div className="bg-[#00f5d4] h-1.5 rounded-full" style={{ width: '100%' }}></div>
                            </div>
                            <span className="text-[#00f5d4] font-bold text-[10px]">100% (TRUTH)</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <input
                              type="number"
                              step="0.5"
                              value={cam.clockOffsetSec}
                              onChange={(e) => updateCameraOffset(cam.id, e.target.value)}
                              className="w-20 px-2.5 py-1 bg-[#0c121d] border border-white/[0.1] rounded-lg text-white font-mono text-xs focus:border-[#00f5d4] outline-none"
                            />
                            <span className="text-slate-500 text-[10px]">sec</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Future Extension Roadmap */
        <div className="relative bg-[#090d15] border border-white/[0.08] rounded-2xl p-6 space-y-4 shadow-hud-card">
          <div className="flex items-center space-x-3 text-cyan-400 font-mono">
            <Cpu className="w-6 h-6" />
            <h2 className="text-sm font-bold uppercase tracking-wider">
              Automatic Visual Flash & Transit Co-Occurrence Roadmap
            </h2>
          </div>
          <p className="text-xs font-mono text-slate-300 leading-relaxed max-w-3xl">
            In surveillance environments without NTP or hardware GPS time, ChronoVision's auto-sync engine will calculate cross-camera correlation curves from common lighting pulses and transit boundary intervals.
          </p>
        </div>
      )}
    </div>
  );
}
