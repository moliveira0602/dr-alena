import React from 'react';

// Ilustração leve em SVG para o Dashboard (sem dependências externas)
// Foca em cartões, gráficos e calendário, usando currentColor para herdar cor.
const DashboardIllustration = ({ className = "w-full h-full" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 600 380"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="img"
    >
      <defs>
        <linearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.7)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.35)" />
        </linearGradient>
        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.15)" />
        </linearGradient>
      </defs>

      {/* Base container */}
      <rect x="0" y="0" width="600" height="380" rx="24" fill="none" />

      {/* Header card */}
      <g transform="translate(24,24)">
        <rect width="552" height="110" rx="16" fill="url(#cardGrad)" />
        {/* Avatar */}
        <circle cx="55" cy="55" r="26" fill="currentColor" className="text-primary" />
        {/* Welcome text lines */}
        <rect x="100" y="34" width="200" height="14" rx="7" fill="currentColor" className="text-foreground" />
        <rect x="100" y="56" width="160" height="10" rx="5" fill="currentColor" className="text-muted-foreground" />
        {/* Date pill */}
        <rect x="400" y="42" width="130" height="26" rx="13" fill="currentColor" className="text-secondary" />
      </g>

      {/* KPI cards */}
      <g transform="translate(24,154)">
        <rect width="128" height="94" rx="14" fill="url(#cardGrad)" />
        <rect x="144" width="128" height="94" rx="14" fill="url(#cardGrad)" />
        <rect x="288" width="128" height="94" rx="14" fill="url(#cardGrad)" />
        <rect x="432" width="128" height="94" rx="14" fill="url(#cardGrad)" />
        {/* Icons */}
        <circle cx="42" cy="28" r="10" fill="currentColor" className="text-success" />
        <circle cx="186" cy="28" r="10" fill="currentColor" className="text-primary" />
        <circle cx="330" cy="28" r="10" fill="currentColor" className="text-info" />
        <circle cx="474" cy="28" r="10" fill="currentColor" className="text-warning" />
        {/* Values */}
        <rect x="24" y="48" width="72" height="14" rx="7" fill="currentColor" className="text-foreground" />
        <rect x="168" y="48" width="72" height="14" rx="7" fill="currentColor" className="text-foreground" />
        <rect x="312" y="48" width="72" height="14" rx="7" fill="currentColor" className="text-foreground" />
        <rect x="456" y="48" width="72" height="14" rx="7" fill="currentColor" className="text-foreground" />
      </g>

      {/* Charts area */}
      <g transform="translate(24,260)">
        {/* Left chart */}
        <rect width="350" height="96" rx="14" fill="url(#cardGrad)" />
        {/* Bars */}
        <rect x="16" y="30" width="18" height="48" fill="url(#barGrad)" className="text-primary" />
        <rect x="44" y="50" width="18" height="28" fill="url(#barGrad)" className="text-primary" />
        <rect x="72" y="38" width="18" height="40" fill="url(#barGrad)" className="text-primary" />
        <rect x="100" y="24" width="18" height="54" fill="url(#barGrad)" className="text-primary" />
        <rect x="128" y="42" width="18" height="36" fill="url(#barGrad)" className="text-primary" />
        <rect x="156" y="52" width="18" height="26" fill="url(#barGrad)" className="text-primary" />

        {/* Right calendar preview */}
        <g transform="translate(370,0)">
          <rect width="182" height="96" rx="14" fill="url(#cardGrad)" />
          <rect x="16" y="20" width="150" height="16" rx="8" fill="currentColor" className="text-muted-foreground" />
          {/* Small calendar grid */}
          {Array.from({ length: 14 }).map((_, i) => (
            <rect
              key={i}
              x={16 + (i % 7) * 22}
              y={44 + Math.floor(i / 7) * 22}
              width="16"
              height="16"
              rx="4"
              fill="currentColor"
              className={i === 9 ? "text-primary" : "text-secondary"}
            />
          ))}
        </g>
      </g>
    </svg>
  );
};

export default DashboardIllustration;