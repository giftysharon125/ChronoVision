import React, { useState, useEffect } from 'react';
import { ShieldAlert, Clock, Radio, Activity, Terminal, Server } from 'lucide-react';
import { useForensic } from '../context/ForensicContext';

export default function Navbar() {
  const { systemSyncStatus, backendConnected } = useForensic();
  const [currentTime, setCurrentTime] = useState(new Date().toTimeString().split(' ')[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toTimeString().split(' ')[0]);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 bg-[#0c121e] border-b border-slate-800/80 px-6 flex items-center justify-between sticky top-0 z-40 select-none">
      {/* Brand Identity */}
      <div className="flex items-center space-x-3">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-teal-950/70 border border-teal-500/40 text-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.25)]">
          <ShieldAlert className="w-6 h-6 animate-pulse" />
          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-teal-400"></div>
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-bold text-lg tracking-wider text-slate-100 font-mono">CHRONO<span className="text-teal-400">VISION</span></span>
            <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-600/30">Forensics Core</span>
          </div>
          <p className="text-xs text-slate-400">Multi-Camera Incident Timeline Reconstruction System</p>
        </div>
      </div>

      {/* Center Forensic Case Banner */}
      <div className="hidden lg:flex items-center space-x-4 bg-slate-900/90 border border-slate-800 rounded-md px-4 py-1.5 text-xs">
        <div className="flex items-center space-x-2 text-slate-300 font-mono">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-slate-400">CASE REF:</span>
          <span className="text-slate-200 font-semibold">CV-2026-INC-8892</span>
        </div>
        <div className="h-3 w-px bg-slate-700"></div>
        <div className="flex items-center space-x-1.5 text-slate-400">
          <span>CLASSIFICATION:</span>
          <span className="text-amber-400 font-medium">RESTRICTED FORENSIC</span>
        </div>
      </div>

      {/* Right Controls & Status */}
      <div className="flex items-center space-x-3">
        {/* FastAPI Backend Status */}
        <div className={`flex items-center space-x-1.5 px-2.5 py-1 rounded text-xs font-mono border ${
          backendConnected 
            ? 'bg-emerald-950/50 text-emerald-300 border-emerald-700/50' 
            : 'bg-amber-950/40 text-amber-300 border-amber-800/40'
        }`}>
          <Server className="w-3.5 h-3.5" />
          <span>{backendConnected ? 'FASTAPI: ONLINE' : 'LOCAL MODE'}</span>
        </div>

        {/* Sync Status Badge */}
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1 rounded bg-teal-950/40 border border-teal-500/30 text-teal-300 text-xs font-mono">
          <Radio className="w-3.5 h-3.5 text-teal-400 animate-ping" />
          <span>{systemSyncStatus}</span>
        </div>

        {/* System Time */}
        <div className="flex items-center space-x-2 text-xs font-mono bg-slate-900 border border-slate-800 px-3 py-1.5 rounded text-slate-300">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          <span>{currentTime}</span>
        </div>
      </div>
    </header>
  );
}
