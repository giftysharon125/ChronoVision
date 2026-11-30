import React, { useState, useEffect } from 'react';
import { 
  Crosshair, 
  Wifi, 
  BatteryCharging, 
  Radio, 
  Clock, 
  Server, 
  ShieldCheck, 
  Compass,
  Cpu
} from 'lucide-react';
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
    <header className="h-16 bg-[#070a10]/95 backdrop-blur-md border-b border-white/[0.08] px-6 flex items-center justify-between sticky top-0 z-50 select-none">
      {/* Brand & Drone Flight Station Identifier */}
      <div className="flex items-center space-x-3.5">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#0c1322] to-[#060910] border border-cyan-400/30 text-cyan-400 shadow-[0_0_20px_rgba(0,245,212,0.2)]">
          <Crosshair className="w-5 h-5 animate-spin-slow text-[#00f5d4]" />
          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#00f5d4] shadow-[0_0_8px_#00f5d4]"></div>
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-base tracking-widest text-slate-100 font-mono">
              CHRONO<span className="text-[#00f5d4]">VISION</span>
            </span>
            <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-950/70 text-[#00f5d4] border border-[#00f5d4]/40">
              HUD v2.0
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-mono tracking-tight">Multi-Sensor Autonomous Forensic Telemetry</p>
        </div>
      </div>

      {/* Center Drone Telemetry Status Bar */}
      <div className="hidden xl:flex items-center space-x-4 bg-[#0a0e17] border border-white/[0.07] rounded-full px-5 py-1.5 text-xs font-mono">
        {/* Signal telemetry */}
        <div className="flex items-center space-x-1.5 text-slate-300">
          <Wifi className="w-3.5 h-3.5 text-[#00f5d4]" />
          <span className="text-slate-500">LINK:</span>
          <span className="text-emerald-400 font-bold">98% (5.8 GHz)</span>
        </div>

        <div className="h-3 w-px bg-white/10"></div>

        {/* GPS Satellites */}
        <div className="flex items-center space-x-1.5 text-slate-300">
          <Compass className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-slate-500">SATS:</span>
          <span className="text-slate-200 font-bold">18 LOCKED</span>
        </div>

        <div className="h-3 w-px bg-white/10"></div>

        {/* Mission / Incident Ref */}
        <div className="flex items-center space-x-1.5 text-slate-400">
          <span className="text-slate-500">MISSION:</span>
          <span className="text-amber-400 font-semibold tracking-wider">CV-2026-INC</span>
        </div>

        <div className="h-3 w-px bg-white/10"></div>

        {/* Power telemetry */}
        <div className="flex items-center space-x-1.5 text-slate-300">
          <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-emerald-400 font-bold">94%</span>
        </div>
      </div>

      {/* Right Controls & Status */}
      <div className="flex items-center space-x-3">
        {/* Backend Online status */}
        <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono border ${
          backendConnected 
            ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.2)]' 
            : 'bg-amber-950/40 text-amber-300 border-amber-500/40'
        }`}>
          <Server className="w-3 h-3" />
          <span className="font-bold">{backendConnected ? 'FASTAPI: LINKED' : 'LOCAL CACHE'}</span>
        </div>

        {/* Clock Sync Status Badge */}
        <div className="hidden md:flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          <Radio className="w-3.5 h-3.5 text-[#00f5d4] animate-pulse" />
          <span>{systemSyncStatus}</span>
        </div>

        {/* System Time Pill */}
        <div className="flex items-center space-x-2 text-xs font-mono bg-[#0c121d] border border-white/[0.08] px-3.5 py-1.5 rounded-full text-slate-200">
          <Clock className="w-3.5 h-3.5 text-[#00f5d4]" />
          <span className="font-bold tracking-wider">{currentTime}</span>
        </div>
      </div>
    </header>
  );
}
