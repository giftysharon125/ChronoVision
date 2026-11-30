import React from 'react';
import { 
  LayoutDashboard, 
  UploadCloud, 
  Cctv, 
  Clock4, 
  ScanEye, 
  GitCommitVertical, 
  BrainCircuit, 
  Video,
  Radio,
  SlidersHorizontal,
  Compass
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';

export default function Sidebar() {
  const { activeTab, setActiveTab, videos, cameras, events } = useForensic();

  const navItems = [
    { id: 'dashboard', label: 'Mission Overview', icon: LayoutDashboard, badge: 'HUD' },
    { id: 'upload', label: 'Stream Payload', icon: UploadCloud, badge: `${videos.length} Feeds` },
    { id: 'cameras', label: 'Sensor Grid', icon: Cctv, badge: `${cameras.length} Nodes` },
    { id: 'clocksync', label: 'Clock Calibration', icon: Clock4, badge: 'Δt SYNC' },
    { id: 'detection', label: 'Target Tracking', icon: ScanEye, badge: 'YOLOv8' },
    { id: 'timeline', label: 'Flight Trajectory', icon: GitCommitVertical, badge: `${events.length} Pts` },
    { id: 'assistant', label: 'Tactical AI Query', icon: BrainCircuit, badge: 'RADAR' },
    { id: 'evidence', label: 'Sensor Viewfinder', icon: Video, badge: 'LIVE' },
  ];

  return (
    <aside className="w-64 bg-[#070a10] border-r border-white/[0.07] flex flex-col justify-between select-none p-3">
      <div className="space-y-4">
        <div className="px-3 pt-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 font-mono flex items-center justify-between">
          <span>Flight Controls</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#00f5d4] animate-ping"></span>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#00f5d4]/15 to-transparent text-[#00f5d4] border-l-2 border-[#00f5d4] shadow-[inset_0_0_15px_rgba(0,245,212,0.1)]'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.03]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#00f5d4]' : 'text-slate-500'}`} />
                  <span className="tracking-tight">{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${
                    isActive 
                      ? 'bg-[#00f5d4]/20 text-[#00f5d4] border border-[#00f5d4]/30' 
                      : 'bg-white/[0.04] text-slate-400 border border-white/[0.05]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Drone Telemetry Flight Status Widget */}
      <div className="p-3.5 rounded-xl bg-[#0b1018] border border-white/[0.06] text-xs font-mono space-y-2 relative overflow-hidden">
        <div className="hud-corner-tl"></div>
        <div className="hud-corner-tr"></div>
        <div className="hud-corner-bl"></div>
        <div className="hud-corner-br"></div>

        <div className="flex items-center justify-between text-slate-300">
          <div className="flex items-center space-x-1.5 text-[#00f5d4]">
            <Compass className="w-3.5 h-3.5" />
            <span className="font-bold text-[10px] uppercase tracking-wider">Flight Envelope</span>
          </div>
          <span className="text-[9px] text-emerald-400 font-bold bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">
            STABLE
          </span>
        </div>

        <div className="space-y-1 text-[10px] text-slate-400 pt-1 border-t border-white/[0.05]">
          <div className="flex justify-between">
            <span className="text-slate-500">SURVEILLANCE GRID:</span>
            <span className="text-slate-200">3 NODES</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">INTEGRITY HASH:</span>
            <span className="text-cyan-400">SHA-256 VALID</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">ALTITUDE REF:</span>
            <span className="text-slate-200">12.4m AGL</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
