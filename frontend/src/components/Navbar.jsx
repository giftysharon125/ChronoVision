import React, { useState, useEffect } from 'react';
import { ShieldAlert, Clock, Radio, Activity, Terminal, Server, Sun, Moon } from 'lucide-react';
import { useForensic } from '../context/ForensicContext';

export default function Navbar() {
  const { systemSyncStatus, backendConnected, theme, toggleTheme } = useForensic();
  const [currentTime, setCurrentTime] = useState(new Date().toTimeString().split(' ')[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toTimeString().split(' ')[0]);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 bg-white dark:bg-[#0c121e] border-b border-slate-200 dark:border-slate-800/80 px-6 flex items-center justify-between sticky top-0 z-40 select-none shadow-sm transition-colors">
      {/* Brand Identity */}
      <div className="flex items-center space-x-3">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-teal-50 dark:bg-teal-950/70 border border-teal-500/40 text-teal-600 dark:text-teal-400 shadow-sm">
          <ShieldAlert className="w-6 h-6 animate-pulse" />
          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-teal-500"></div>
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-bold text-lg tracking-wider text-slate-900 dark:text-slate-100 font-mono">
              CHRONO<span className="text-teal-600 dark:text-teal-400">VISION</span>
            </span>
            <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 border border-teal-300 dark:border-teal-600/30">
              Forensics Core
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Multi-Camera Incident Timeline Reconstruction System</p>
        </div>
      </div>

      {/* Center Forensic Case Banner */}
      <div className="hidden lg:flex items-center space-x-4 bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-md px-4 py-1.5 text-xs">
        <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300 font-mono">
          <Terminal className="w-3.5 h-3.5 text-teal-600 dark:text-cyan-400" />
          <span className="text-slate-500 dark:text-slate-400">CASE REF:</span>
          <span className="text-slate-900 dark:text-slate-200 font-semibold">CV-2026-INC-8892</span>
        </div>
        <div className="h-3 w-px bg-slate-300 dark:bg-slate-700"></div>
        <div className="flex items-center space-x-1.5 text-slate-500 dark:text-slate-400">
          <span>CLASSIFICATION:</span>
          <span className="text-amber-600 dark:text-amber-400 font-medium">RESTRICTED FORENSIC</span>
        </div>
      </div>

      {/* Right Controls & Status */}
      <div className="flex items-center space-x-3">
        {/* Light / Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          title={theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center space-x-1.5 text-xs font-mono"
        >
          {theme === 'light' ? (
            <>
              <Moon className="w-4 h-4 text-slate-600" />
              <span className="hidden sm:inline">Dark</span>
            </>
          ) : (
            <>
              <Sun className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Light</span>
            </>
          )}
        </button>

        {/* FastAPI Backend Status */}
        <div className={`flex items-center space-x-1.5 px-2.5 py-1 rounded text-xs font-mono border ${
          backendConnected 
            ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700/50' 
            : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800/40'
        }`}>
          <Server className="w-3.5 h-3.5" />
          <span>{backendConnected ? 'FASTAPI: ONLINE' : 'LOCAL MODE'}</span>
        </div>

        {/* Sync Status Badge */}
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1 rounded bg-teal-50 dark:bg-teal-950/40 border border-teal-300 dark:border-teal-500/30 text-teal-800 dark:text-teal-300 text-xs font-mono">
          <Radio className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 animate-ping" />
          <span>{systemSyncStatus}</span>
        </div>

        {/* System Time */}
        <div className="flex items-center space-x-2 text-xs font-mono bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded text-slate-700 dark:text-slate-300">
          <Clock className="w-3.5 h-3.5 text-teal-600 dark:text-cyan-400" />
          <span>{currentTime}</span>
        </div>
      </div>
    </header>
  );
}
