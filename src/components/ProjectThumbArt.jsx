export default function ProjectThumbArt({ type, accent = '#39d5ff' }) {
  return (
    <div className="card-thumb" style={{ '--thumb-accent': accent }}>
      <div className="card-thumb-glow" />
      <svg viewBox="0 0 320 180" className="card-thumb-svg" aria-hidden="true">
        <defs>
          <linearGradient id={`grad-${type}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {type === 'pulse' && (
          <>
            <path
              d="M20 98 L82 98 L104 52 L134 134 L162 36 L192 126 L216 98 L300 98"
              fill="none"
              stroke={`url(#grad-${type})`}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="162" cy="36" r="4" fill="#ffffff" />
            <circle cx="162" cy="36" r="12" fill={accent} fillOpacity="0.22" />
          </>
        )}

        {type === 'grid' && (
          <>
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3, 4].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={44 + c * 48}
                  y={28 + r * 32}
                  width="36"
                  height="22"
                  rx="4"
                  fill={(r + c) % 3 === 0 ? accent : '#ffffff'}
                  fillOpacity={(r + c) % 3 === 0 ? 0.35 : 0.08}
                  stroke={accent}
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              ))
            )}
          </>
        )}

        {type === 'rings' && (
          <>
            {[26, 48, 70, 92].map((rad, idx) => (
              <circle
                key={rad}
                cx="160"
                cy="90"
                r={rad}
                fill="none"
                stroke={idx % 2 === 0 ? accent : '#ffffff'}
                strokeOpacity={0.65 - idx * 0.12}
                strokeWidth="1.5"
                strokeDasharray={idx === 2 ? '6 6' : undefined}
              />
            ))}
            <circle cx="160" cy="90" r="8" fill="#ffffff" />
          </>
        )}

        {type === 'nodes' && (
          <>
            <line x1="70" y1="50" x2="160" y2="90" stroke={accent} strokeOpacity="0.6" strokeWidth="1.6" />
            <line x1="70" y1="130" x2="160" y2="90" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.6" />
            <line x1="160" y1="90" x2="250" y2="52" stroke={accent} strokeOpacity="0.7" strokeWidth="1.6" />
            <line x1="160" y1="90" x2="250" y2="128" stroke="#ff4fa3" strokeOpacity="0.6" strokeWidth="1.6" />
            {[
              [70, 50],
              [70, 130],
              [160, 90],
              [250, 52],
              [250, 128],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="10" fill={accent} fillOpacity="0.18" />
                <circle cx={cx} cy={cy} r="4" fill="#ffffff" />
              </g>
            ))}
          </>
        )}

        {type === 'wave' && (
          <>
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                d={`M 20 ${58 + i * 16} Q 95 ${26 + i * 14}, 160 ${90 + i * 8} T 300 ${68 + i * 12}`}
                fill="none"
                stroke={i % 2 === 0 ? accent : '#ffffff'}
                strokeOpacity={0.75 - i * 0.12}
                strokeWidth="1.6"
              />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}
