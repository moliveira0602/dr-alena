import React from 'react';

const KpiCard = ({ title, value, goal, progress, icon: Icon, tooltipText, onClick, highlight = false }) => (
  <button
    type="button"
    onClick={onClick}
    title={tooltipText}
    className={`text-left rounded-2xl p-4 shadow-sm flex flex-col transition-shadow hover:shadow-md ${
      highlight ? 'bg-primary text-primary-foreground' : 'bg-card'
    }`}
  >
    <span className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${highlight ? 'bg-white/15' : 'bg-primary/10 text-primary'}`}>
      <Icon className="w-[18px] h-[18px]" />
    </span>
    <span className={`text-xs font-medium ${highlight ? 'text-white/85' : 'text-muted-foreground'}`}>{title}</span>
    <span className="text-2xl font-bold tracking-tight mt-1 tabular-nums">{value}</span>
    {progress !== undefined && (
      <span className="w-full mt-auto pt-3 block">
        <span className={`block h-1.5 rounded-full overflow-hidden ${highlight ? 'bg-white/25' : 'bg-secondary'}`}>
          <span className={`block h-full rounded-full ${highlight ? 'bg-white' : 'bg-primary'}`} style={{ width: `${Math.min(progress, 100)}%` }} />
        </span>
        <span className={`block text-xs mt-1.5 ${highlight ? 'text-white/85' : 'text-muted-foreground'}`}>Meta {goal}</span>
      </span>
    )}
  </button>
);

export default KpiCard;
