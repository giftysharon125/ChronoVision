import React from 'react';

export default function StatCard({ title, value, subtitle, icon: Icon, color = 'cyan', trend }) {
  const colorMap = {
    cyan: {
      text: 'text-[#00f5d4]',
      badge: 'border-[#00f5d4]/30 bg-[#00f5d4]/10 text-[#00f5d4]',
      glow: 'shadow-[0_0_15px_rgba(0,245,212,0.12)]',
      borderAccent: 'border-t-[#00f5d4]'
    },
    green: {
      text: 'text-[#00ff88]',
      badge: 'border-[#00ff88]/30 bg-[#00ff88]/10 text-[#00ff88]',
      glow: 'shadow-[0_0_15px_rgba(0,255,136,0.12)]',
      borderAccent: 'border-t-[#00ff88]'
    },
    amber: {
      text: 'text-[#ffb703]',
      badge: 'border-[#ffb703]/30 bg-[#ffb703]/10 text-[#ffb703]',
      glow: 'shadow-[0_0_15px_rgba(255,183,3,0.12)]',
      borderAccent: 'border-t-[#ffb703]'
    },
    blue: {
      text: 'text-sky-400',
      badge: 'border-sky-400/30 bg-sky-950/20 text-sky-400',
      glow: 'shadow-[0_0_15px_rgba(56,189,248,0.12)]',
      borderAccent: 'border-t-sky-400'
    },
    teal: {
      text: 'text-teal-400',
      badge: 'border-teal-400/30 bg-teal-950/20 text-teal-400',
      glow: 'shadow-[0_0_15px_rgba(45,212,191,0.12)]',
      borderAccent: 'border-t-teal-400'
    },
    emerald: {
      text: 'text-emerald-400',
      badge: 'border-emerald-400/30 bg-emerald-950/20 text-emerald-400',
      glow: 'shadow-[0_0_15px_rgba(16,185,129,0.12)]',
      borderAccent: 'border-t-emerald-400'
    }
  };

  const currentTheme = colorMap[color] || colorMap.cyan;

  return (
    <div className={`relative bg-[#090d15] border border-white/[0.07] rounded-2xl p-5 shadow-hud-card hover:border-white/[0.15] transition-all overflow-hidden ${currentTheme.glow}`}>
      {/* Corner Reticle Accents */}
      <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#00f5d4]/40 rounded-tl-sm"></div>
      <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#00f5d4]/40 rounded-tr-sm"></div>

      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">{title}</span>
        <div className={`p-2 rounded-xl border ${currentTheme.badge}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div className="flex items-baseline space-x-2">
        <span className="text-2xl font-extrabold font-mono text-white tracking-tight">{value}</span>
        {trend && (
          <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full ${currentTheme.badge}`}>
            {trend}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="text-[11px] text-slate-500 mt-2 font-mono flex items-center space-x-1.5">
          <span className="w-1 h-1 rounded-full bg-slate-600"></span>
          <span>{subtitle}</span>
        </p>
      )}
    </div>
  );
}
