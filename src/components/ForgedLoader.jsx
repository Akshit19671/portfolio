import { useEffect, useState } from 'react';

export default function ForgedLoader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 900;

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setClosing(true);
        setTimeout(() => onDone?.(), 420);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <div
      className={`fl ${closing ? 'fl-out' : ''}`}
      role="progressbar"
      aria-label="Loading"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
    >
      <div className="fl-stage">
        <div className="fl-count" style={{ left: `${pct}%` }}>
          {pct}%
        </div>

        <div className="fl-track">
          <div className="fl-line fl-cyan" style={{ width: `${pct}%` }} />
          <div className="fl-line fl-magenta" style={{ width: `${pct}%` }} />
          <div className="fl-line fl-core" style={{ width: `${pct}%` }} />
          <div className="fl-spark" style={{ left: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
