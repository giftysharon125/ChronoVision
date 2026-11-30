import React from 'react';

export default function StatCard({ title, value, subtitle, icon: Icon, color = 'teal', trend }) {
  const colorMap = {
    teal: 'text-teal-700 dark:text-teal-400 border-teal-200 dark:border-teal-500/20 bg-teal-50 dark:bg-teal-950/20',
    cyan: 'text-cyan-700 dark:text-cyan-400 border-cyan-200 dark:border-cyan-500/20 bg-cyan-50 dark:bg-cyan-950/20',
    blue: 'text-sky-700 dark:text-sky-400 border-sky-200 dark:border-sky-500/20 bg-sky-50 dark:bg-sky-950/20',
    amber: 'text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/20 bg-amber-50 dark:bg-amber-950/20',
    emerald: 'text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20 bg-emerald-50 dark:bg-emerald-950/20',
  };

  const selectedColor = colorMap[color] || colorMap.teal;

  return (
    <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">{title}</span>
        <div className={`p-2 rounded-lg border ${selectedColor}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="flex items-baseline space-x-2">
        <span className="text-2xl font-bold font-mono text-slate-900 dark:text-slate-100">{value}</span>
        {trend && <span className="text-xs text-teal-600 dark:text-teal-400 font-mono font-medium">{trend}</span>}
      </div>
      {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sans">{subtitle}</p>}
    </div>
  );
}
