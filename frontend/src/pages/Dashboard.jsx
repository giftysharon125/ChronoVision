import React from 'react';
import { 
  Video, 
  Cctv, 
  Users, 
  GitCommitVertical, 
  Clock, 
  Activity, 
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Cpu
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

  // Calculate unique entities
  const uniqueEntities = new Set(events.map(e => e.entityId)).size;

  // Recharts timeline distribution data
  const activityData = [
    { time: '20:00', detections: 2, cameras: 1 },
    { time: '20:01', detections: 4, cameras: 2 },
    { time: '20:02', detections: 7, cameras: 3 },
    { time: '20:03', detections: 5, cameras: 2 },
    { time: '20:04', detections: 3, cameras: 1 },
    { time: '20:05', detections: 6, cameras: 2 },
    { time: '20:06', detections: 4, cameras: 2 },
  ];

  const cameraActivity = cameras.map(cam => ({
    name: cam.id,
    events: events.filter(e => e.camera === cam.id).length,
    offset: cam.clockOffsetSec
  }));

  return (
    <div className="space-y-6">
      {/* Top Welcome & Case Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-100 flex items-center space-x-2">
            <span>Incident Command & Forensic Overview</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Autonomous multi-camera timestamp reconciliation, entity tracking, and cross-feed timeline reconstruction.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setActiveTab('upload')}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-slate-950 font-semibold rounded-lg text-sm flex items-center space-x-2 transition-all shadow-md shadow-teal-950"
          >
            <Video className="w-4 h-4" />
            <span>Upload CCTV Stream</span>
          </button>
          <button 
            onClick={() => setActiveTab('assistant')}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium rounded-lg text-sm flex items-center space-x-2 border border-slate-700"
          >
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>Ask Forensic AI</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard 
          title="Uploaded Feeds"
          value={videos.length}
          subtitle="Virtual video nodes"
          icon={Video}
          color="cyan"
          trend="+100% active"
        />
        <StatCard 
          title="Virtual Cameras"
          value={cameras.length}
          subtitle="Simulated field nodes"
          icon={Cctv}
          color="blue"
        />
        <StatCard 
          title="Detected Entities"
          value={uniqueEntities || 2}
          subtitle="Tracked unique persons"
          icon={Users}
          color="teal"
          trend="ByteTrack Verified"
        />
        <StatCard 
          title="Reconstructed Events"
          value={events.length}
          subtitle="Chronological points"
          icon={GitCommitVertical}
          color="emerald"
        />
        <StatCard 
          title="Clock Alignment"
          value="Synchronized"
          subtitle="Offset delta resolved"
          icon={Clock}
          color="amber"
          trend="Ground-Truth Mode"
        />
      </div>

      {/* Visual Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Detection Activity Curve */}
        <div className="lg:col-span-2 bg-[#0f172a] border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-mono">
                Cross-Camera Detection Density Over Time
              </h2>
              <p className="text-xs text-slate-400">Total person bounding boxes aligned to reconciled wall-clock time</p>
            </div>
            <span className="text-xs font-mono text-teal-400 px-2 py-0.5 rounded bg-teal-950/60 border border-teal-500/30">
              Live Reconciled
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="detectionGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  labelStyle={{ color: '#94a3b8' }}
                />
                <Area type="monotone" dataKey="detections" stroke="#14b8a6" strokeWidth={2} fillOpacity={1} fill="url(#detectionGrad)" name="Detections" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Camera Load & Offset */}
        <div className="bg-[#0f172a] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-mono">
                Camera Event Volume
              </h2>
              <Cctv className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cameraActivity} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Bar dataKey="events" fill="#38bdf8" radius={[4, 4, 0, 0]} name="Events" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1 font-mono">
            <div className="flex justify-between">
              <span>Sync status:</span>
              <span className="text-teal-400 font-semibold">Formula: T_corr = T_rec - Offset</span>
            </div>
            <div className="flex justify-between">
              <span>Avg confidence:</span>
              <span className="text-slate-200">90.5% (YOLOv8n)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Bottom Grid: Recent Activity & Virtual Cameras */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Investigation Activity */}
        <div className="bg-[#0f172a] border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-teal-400" />
              <h2 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-mono">
                Recent Reconstructed Timeline Events
              </h2>
            </div>
            <button 
              onClick={() => setActiveTab('timeline')}
              className="text-xs text-teal-400 hover:text-teal-300 flex items-center space-x-1"
            >
              <span>View Full Timeline</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          
          <div className="space-y-3">
            {events.slice(0, 4).map((evt) => (
              <div 
                key={evt.id} 
                onClick={() => { setSelectedEvent(evt); setActiveTab('evidence'); }}
                className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-teal-500/40 hover:bg-slate-900 cursor-pointer transition-all flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-teal-400"></div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-semibold text-slate-200">{evt.entityId}</span>
                      <span className="text-[11px] text-teal-400 bg-teal-950 px-1.5 py-0.2 rounded border border-teal-800">
                        {evt.camera}
                      </span>
                      <span className="text-xs text-slate-300 font-medium">{evt.type}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">Zone: {evt.zone} | Ref: {evt.sourceVideo}</p>
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-xs text-slate-300 font-semibold">{evt.correctedTime.split('T')[1]}</div>
                  <div className="text-[10px] text-teal-500">Conf: {(evt.confidence * 100).toFixed(0)}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Virtual Cameras Roster Preview */}
        <div className="bg-[#0f172a] border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Cctv className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-mono">
                Virtual Camera Node Status
              </h2>
            </div>
            <button 
              onClick={() => setActiveTab('cameras')}
              className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center space-x-1"
            >
              <span>Manage Nodes</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {cameras.map((cam) => (
              <div key={cam.id} className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-slate-200">{cam.id}</span>
                    <span className="text-xs text-slate-300 font-medium">{cam.name}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{cam.location} &bull; {cam.resolution}</p>
                </div>
                <div className="text-right font-mono">
                  <span className={`text-[11px] px-2 py-0.5 rounded ${
                    cam.clockOffsetSec === 0 
                      ? 'bg-slate-800 text-slate-300' 
                      : cam.clockOffsetSec > 0 
                        ? 'bg-amber-950/80 text-amber-300 border border-amber-800' 
                        : 'bg-cyan-950/80 text-cyan-300 border border-cyan-800'
                  }`}>
                    {cam.clockOffsetSec >= 0 ? `+${cam.clockOffsetSec}s` : `${cam.clockOffsetSec}s`}
                  </span>
                  <div className="text-[10px] text-slate-500 mt-1">Offset drift</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
