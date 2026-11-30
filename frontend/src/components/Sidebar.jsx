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
  FileCheck2
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';

export default function Sidebar() {
  const { activeTab, setActiveTab, videos, cameras, events } = useForensic();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'upload', label: 'Video Upload', icon: UploadCloud, badge: `${videos.length} Files` },
    { id: 'cameras', label: 'Virtual Cameras', icon: Cctv, badge: `${cameras.length} Nodes` },
    { id: 'clocksync', label: 'Clock Sync', icon: Clock4, badge: 'Active' },
    { id: 'detection', label: 'AI Detection', icon: ScanEye, badge: 'YOLOv8' },
    { id: 'timeline', label: 'Reconstructed Timeline', icon: GitCommitVertical, badge: `${events.length} Evts` },
    { id: 'assistant', label: 'AI Investigation', icon: BrainCircuit, badge: 'RAG' },
    { id: 'evidence', label: 'Evidence Viewer', icon: Video, badge: 'Sync' },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-[#0a0e17] border-r border-slate-200 dark:border-slate-800/80 flex flex-col justify-between select-none shadow-sm transition-colors">
      <div className="py-4">
        <div className="px-5 mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 font-mono">
          Forensic Modules
        </div>
        <nav className="space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border border-teal-300 dark:border-teal-500/30 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400 dark:text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                    isActive 
                      ? 'bg-teal-100 dark:bg-teal-900/80 text-teal-800 dark:text-teal-200 border border-teal-300 dark:border-teal-500/40' 
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Forensic Audit Integrity Widget */}
      <div className="p-4 m-3 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 font-mono space-y-2">
        <div className="flex items-center space-x-2 text-teal-700 dark:text-teal-400">
          <FileCheck2 className="w-4 h-4" />
          <span className="font-semibold uppercase tracking-wider text-[11px]">Audit Chain</span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
          SHA-256 evidence integrity logging active. Timestamps reconciled without video alteration.
        </p>
        <div className="text-[10px] text-slate-400 dark:text-slate-500 flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
          <span>Engine: YOLOv8+ByteTrack</span>
          <span className="text-teal-700 dark:text-teal-400 font-semibold">v1.0-READY</span>
        </div>
      </div>
    </aside>
  );
}
