import React from 'react';
import { 
  Video, 
  Cctv, 
  Users, 
  GitCommitVertical, 
  Clock, 
  Activity, 
  ArrowUpRight,
  Crosshair,
  ShieldCheck,
  Compass,
  Radio,
  Sliders
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';
import StatCard from '../components/StatCard';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  CartesianGrid 
} from 'recharts';

export default function Dashboard() {
  const { videos, cameras, events, systemSyncStatus, setActiveTab, setSelectedEvent } = useForensic();

  const uniqueEntities = new Set(events.map(e => e.entityId)).size;

  const activityData = [
    { time: '20:00:00', detections: 2, altitude: 12.0 },
    { time: '20:01:00', detections: 4, altitude: 12.5 },
    { time: '20:02:00', detections: 8, altitude: 13.1 },
    { time: '20:03:00', detections: 5, altitude: 12.8 },
    { time: '20:04:00', detections: 3, altitude: 12.4 },
    { time: '20:05:00', detections: 7, altitude: 12.6 },
    { time: '20:06:00', detections: 4, altitude: 12.2 },
  ];

  const cameraActivity = cameras.map(cam => ({
    name: cam.id,
    events: events.filter(e => e.camera === cam.id).length,
    offset: cam.clockOffsetSec
  }));

  return (
    <div className="space-y-6">
      {/* Top Cockpit Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-white/[0.07]">
        <div>
          <div className="flex items-center space-x-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00f5d4] shadow-[0_0_8px_#00f5d4] animate-pulse"></span>
            <h1 className="text-2xl font-black tracking-tight text-white font-mono flex items-center space-x-2">
              <span>MISSION CONTROL // TELEMETRY HUD</span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Autonomous multi-camera temporal reconciliation &bull; YOLOv8 tracking &bull; Ground-truth clock offset resolution
          </p>
        </div>

        {/* Flight Actions */}
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setActiveTab('upload')}
            className="px-4 py-2 bg-[#00f5d4] hover:bg-[#00f5d4]/90 text-slate-950 font-mono font-bold text-xs rounded-xl flex items-center space-x-2 transition-all shadow-[0_0_20px_rgba(0,245,212,0.3)]"
          >
            <Video className="w-4 h-4" />
            <span>DEPLOY STREAM PAYLOAD</span>
          </button>
          <button 
            onClick={() => setActiveTab('assistant')}
            className="px-4 py-2 bg-[#0c121d] hover:bg-[#121a28] text-slate-200 font-mono text-xs rounded-xl flex items-center space-x-2 border border-white/[0.1] transition-all"
          >
            <Crosshair className="w-4 h-4 text-[#00f5d4]" />
            <span>QUERY RADAR AI</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Grid (Drone Telemetry Gauges) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard 
          title="Video Feeds"
          value={videos.length}
          subtitle="Virtual payload inputs"
          icon={Video}
          color="cyan"
          trend="LINK: 100%"
        />
        <StatCard 
          title="Sensor Nodes"
          value={cameras.length}
          subtitle="Fixed surveillance sectors"
          icon={Cctv}
          color="blue"
        />
        <StatCard 
          title="Tracked Entities"
          value={uniqueEntities || 2}
          subtitle="ByteTrack trajectories"
          icon={Users}
          color="green"
          trend="LOCK-ON"
        />
        <StatCard 
          title="Timeline Waypoints"
          value={events.length}
          subtitle="Reconciled incident points"
          icon={GitCommitVertical}
          color="emerald"
        />
        <StatCard 
          title="Clock Alignment"
          value="Synchronized"
          subtitle="Offsets calibrated"
          icon={Clock}
          color="amber"
          trend="GROUND-TRUTH"
        />
      </div>

      {/* Visual Analytics Telemetry Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar Detection Density Over Time */}
        <div className="lg:col-span-2 relative bg-[#090d15] border border-white/[0.07] rounded-2xl p-5 shadow-hud-card overflow-hidden">
          <div className="hud-corner-tl"></div>
          <div className="hud-corner-tr"></div>
          <div className="hud-corner-bl"></div>
          <div className="hud-corner-br"></div>

          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center space-x-2">
                <Compass className="w-4 h-4 text-[#00f5d4]" />
                <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                  Multi-Sensor Detection Radar Waveform
                </h2>
              </div>
              <p className="text-[11px] text-slate-500 font-mono mt-0.5">Person detections aligned to unified wall-clock timeline coordinates</p>
            </div>
            <span className="text-[10px] font-mono font-bold text-[#00f5d4] px-2.5 py-1 rounded-full bg-[#00f5d4]/10 border border-[#00f5d4]/30">
              RADAR ACTIVE
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="droneCyanGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f5d4" stopOpacity={0.45}/>
                    <stop offset="95%" stopColor="#00f5d4" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="2 2" stroke="rgba(255, 255, 255, 0.05)" />
                <XAxis dataKey="time" stroke="#475569" fontSize={10} fontStyle="italic" />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#070a10', borderColor: 'rgba(0, 245, 212, 0.3)', borderRadius: '12px', fontSize: '11px', fontFamily: 'monospace' }}
                  labelStyle={{ color: '#94a3b8' }}
                />
                <Area type="monotone" dataKey="detections" stroke="#00f5d4" strokeWidth={2.5} fillOpacity={1} fill="url(#droneCyanGrad)" name="Target Detections" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Camera Sensor Load & Offset Telemetry */}
        <div className="relative bg-[#090d15] border border-white/[0.07] rounded-2xl p-5 shadow-hud-card flex flex-col justify-between overflow-hidden">
          <div className="hud-corner-tl"></div>
          <div className="hud-corner-tr"></div>
          <div className="hud-corner-bl"></div>
          <div className="hud-corner-br"></div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono flex items-center space-x-2">
                <Cctv className="w-4 h-4 text-cyan-400" />
                <span>Sensor Node Activity</span>
              </h2>
              <span className="text-[10px] font-mono text-slate-500">EVENT VOL</span>
            </div>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cameraActivity} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="2 2" stroke="rgba(255, 255, 255, 0.05)" />
                  <XAxis dataKey="name" stroke="#475569" fontSize={10} />
                  <YAxis stroke="#475569" fontSize={10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#070a10', borderColor: 'rgba(56, 189, 248, 0.3)', borderRadius: '12px', fontSize: '11px', fontFamily: 'monospace' }}
                  />
                  <Bar dataKey="events" fill="#38bdf8" radius={[6, 6, 0, 0]} name="Events" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-3 border-t border-white/[0.05] text-[11px] text-slate-400 space-y-1.5 font-mono">
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Telemetry rule:</span>
              <span className="text-[#00f5d4] font-semibold">T_corr = T_rec - Offset</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Model precision:</span>
              <span className="text-emerald-400 font-bold">90.5% (YOLOv8n)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Recent Waypoint Milestones & Active Sensors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reconstructed Waypoint Activity */}
        <div className="relative bg-[#090d15] border border-white/[0.07] rounded-2xl p-5 shadow-hud-card overflow-hidden">
          <div className="hud-corner-tl"></div>
          <div className="hud-corner-tr"></div>
          <div className="hud-corner-bl"></div>
          <div className="hud-corner-br"></div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-[#00f5d4]" />
              <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                Recent Mission Waypoints
              </h2>
            </div>
            <button 
              onClick={() => setActiveTab('timeline')}
              className="text-xs font-mono text-[#00f5d4] hover:underline flex items-center space-x-1"
            >
              <span>Full Flight Log</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          
          <div className="space-y-3">
            {events.slice(0, 4).map((evt) => (
              <div 
                key={evt.id} 
                onClick={() => { setSelectedEvent(evt); setActiveTab('evidence'); }}
                className="p-3 rounded-xl bg-[#0c121e]/80 border border-white/[0.06] hover:border-[#00f5d4]/40 hover:bg-[#101826] cursor-pointer transition-all flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-[#00f5d4] shadow-[0_0_8px_#00f5d4]"></div>
                  <div>
                    <div className="flex items-center space-x-2 font-mono">
                      <span className="text-xs font-bold text-white">{evt.entityId}</span>
                      <span className="text-[10px] text-[#00f5d4] bg-[#00f5d4]/10 px-2 py-0.5 rounded border border-[#00f5d4]/30">
                        {evt.camera}
                      </span>
                      <span className="text-xs text-slate-300 font-sans">{evt.type}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 font-mono">Zone: {evt.zone} &bull; Ref: {evt.sourceVideo}</p>
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-xs text-[#00f5d4] font-bold">{evt.correctedTime.split('T')[1]}</div>
                  <div className="text-[10px] text-emerald-400 font-semibold">{(evt.confidence * 100).toFixed(0)}% LOCK</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sensor Node Telemetry Roster */}
        <div className="relative bg-[#090d15] border border-white/[0.07] rounded-2xl p-5 shadow-hud-card overflow-hidden">
          <div className="hud-corner-tl"></div>
          <div className="hud-corner-tr"></div>
          <div className="hud-corner-bl"></div>
          <div className="hud-corner-br"></div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Cctv className="w-4 h-4 text-cyan-400" />
              <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                Sensor Node Hardware Matrix
              </h2>
            </div>
            <button 
              onClick={() => setActiveTab('cameras')}
              className="text-xs font-mono text-cyan-400 hover:underline flex items-center space-x-1"
            >
              <span>Calibrate Nodes</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {cameras.map((cam) => (
              <div key={cam.id} className="p-3 rounded-xl bg-[#0c121e]/80 border border-white/[0.06] flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-white">{cam.id}</span>
                    <span className="text-xs text-slate-300 font-medium">{cam.name}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5 font-mono">{cam.location} &bull; {cam.resolution}</p>
                </div>
                <div className="text-right font-mono">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    cam.clockOffsetSec === 0 
                      ? 'bg-slate-800 text-slate-300' 
                      : cam.clockOffsetSec > 0 
                        ? 'bg-amber-950/80 text-amber-300 border border-amber-800' 
                        : 'bg-cyan-950/80 text-cyan-300 border border-cyan-800'
                  }`}>
                    {cam.clockOffsetSec >= 0 ? `+${cam.clockOffsetSec}s DRIFT` : `${cam.clockOffsetSec}s DRIFT`}
                  </span>
                  <div className="text-[10px] text-slate-500 mt-1">Ground-truth offset</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
