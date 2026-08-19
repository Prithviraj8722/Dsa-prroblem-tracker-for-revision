import React from 'react';

export default function StatCard({
  title,
  value,
  subvalue,
  icon: Icon,
  trend,
  colorScheme = 'cyan',
  onClick
}) {
  const colorStyles = {
    cyan: {
      border: 'border-cyan-500/20 hover:border-cyan-500/40',
      glow: 'shadow-cyan-500/5',
      iconBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
      badge: 'text-cyan-400 bg-cyan-500/10'
    },
    emerald: {
      border: 'border-emerald-500/20 hover:border-emerald-500/40',
      glow: 'shadow-emerald-500/5',
      iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      badge: 'text-emerald-400 bg-emerald-500/10'
    },
    amber: {
      border: 'border-amber-500/20 hover:border-amber-500/40',
      glow: 'shadow-amber-500/5',
      iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      badge: 'text-amber-400 bg-amber-500/10'
    },
    rose: {
      border: 'border-rose-500/20 hover:border-rose-500/40',
      glow: 'shadow-rose-500/5',
      iconBg: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      badge: 'text-rose-400 bg-rose-500/10'
    },
    purple: {
      border: 'border-purple-500/20 hover:border-purple-500/40',
      glow: 'shadow-purple-500/5',
      iconBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      badge: 'text-purple-400 bg-purple-500/10'
    },
    indigo: {
      border: 'border-indigo-500/20 hover:border-indigo-500/40',
      glow: 'shadow-indigo-500/5',
      iconBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      badge: 'text-indigo-400 bg-indigo-500/10'
    }
  };

  const currentStyle = colorStyles[colorScheme] || colorStyles.cyan;

  return (
    <div
      onClick={onClick}
      className={`glass-panel rounded-2xl p-5 border ${currentStyle.border} shadow-lg ${currentStyle.glow} transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:-translate-y-1' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>
        {Icon && (
          <div className={`p-2.5 rounded-xl border ${currentStyle.iconBg}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <div className="text-3xl font-extrabold tracking-tight text-white font-mono">
          {value}
        </div>
        {trend && (
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${currentStyle.badge}`}>
            {trend}
          </span>
        )}
      </div>

      {subvalue && (
        <div className="mt-1 text-xs text-slate-400 flex items-center justify-between">
          <span>{subvalue}</span>
        </div>
      )}
    </div>
  );
}
