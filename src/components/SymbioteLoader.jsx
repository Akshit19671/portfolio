import { useEffect, useState } from 'react';

export default function SymbioteLoader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let rafId;
    const start = performance.now();
    const duration = 950;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFading(true);
        setTimeout(() => {
          onDone?.();
        }, 420);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  return (
    <div className={`sym-loader ${fading ? 'sym-loader-fade' : ''}`} aria-hidden="true">
      <div className="sym-loader-inner">
        {/* Stylized Venom Eyes SVG */}
        <svg
          className="sym-loader-eyes"
          viewBox="0 0 180 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 14C34 20 56 32 76 52C52 54 24 44 12 14Z"
            fill="#ffffff"
          />
          <path
            d="M168 14C146 20 124 32 104 52C128 54 156 44 168 14Z"
            fill="#ffffff"
          />
        </svg>

        <div className="sym-trace-track">
          <div className="sym-trace-fill" style={{ width: `${progress}%` }} />
          <div className="sym-trace-spark" style={{ left: `${progress}%` }} />
        </div>

        <div className="sym-loader-meta font-mono">
          <span>WE ARE AKSHIT // SYMBIOTE.INIT</span>
          <span>{String(progress).padStart(3, '0')}%</span>
        </div>
      </div>
    </div>
  );
}
