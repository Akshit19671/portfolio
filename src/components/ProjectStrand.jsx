import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import ProjectThumbArt from './ProjectThumbArt';

function mod(n, m) {
  return ((n % m) + m) % m;
}

export default function ProjectStrand({ onSelectProject }) {
  const [scrollIndex, setScrollIndex] = useState(0);
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const pointerTilt = useRef({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const total = PROJECTS.length;
  const activeIdx = mod(Math.round(scrollIndex), total);
  const activeProject = PROJECTS[activeIdx];

  useEffect(() => {
    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      currentRef.current += (targetRef.current - currentRef.current) * 0.12;
      if (Math.abs(targetRef.current - currentRef.current) > 0.0005) {
        setScrollIndex(currentRef.current);
      }
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    let snapTimer;
    const scheduleSnap = () => {
      clearTimeout(snapTimer);
      snapTimer = setTimeout(() => {
        targetRef.current = Math.round(targetRef.current);
      }, 140);
    };

    const onWheel = (e) => {
      e.preventDefault();
      targetRef.current += e.deltaY * 0.0028;
      scheduleSnap();
    };

    let touchStartY = 0;
    const onTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      const dy = touchStartY - e.touches[0].clientY;
      touchStartY = e.touches[0].clientY;
      targetRef.current += dy * 0.006;
      scheduleSnap();
    };

    const onKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        targetRef.current = Math.round(targetRef.current) + 1;
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        targetRef.current = Math.round(targetRef.current) - 1;
      } else if (e.key === 'Enter') {
        const idx = mod(Math.round(targetRef.current), total);
        onSelectProject(PROJECTS[idx]);
      }
    };

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerTilt.current = { x: nx, y: ny };
      setTilt({ x: nx, y: ny });
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      clearTimeout(snapTimer);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [onSelectProject, total]);

  const handleCardClick = (offset, project) => {
    if (Math.abs(offset) < 0.25) {
      window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
    } else {
      targetRef.current += offset;
    }
  };

  return (
    <section className="strand-stage" aria-label="Featured Projects 3D Strand">
      {/* Left Column: Infinite Vertical Curved 3D Card Strand */}
      <div className="strand-column">
        {PROJECTS.map((project, i) => {
          let offset = i - mod(scrollIndex, total);
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const absOff = Math.abs(offset);
          const isCenter = absOff < 0.45;
          const translateY = offset * 275;
          const translateZ = -absOff * absOff * 95;
          const rotateX = -offset * 16 + tilt.y * -4;
          const rotateY = 12 + tilt.x * 6;
          const scale = Math.max(0.76, 1 - absOff * 0.11);
          const opacity = Math.max(0.18, 1 - absOff * 0.36);

          return (
            <article
              key={project.slug}
              className={`strand-card ${isCenter ? 'is-active' : ''}`}
              style={{
                transform: `perspective(1200px) translate3d(0, ${translateY}px, ${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: Math.round(20 - absOff * 5),
                '--card-accent': project.accent,
              }}
              onClick={() => handleCardClick(offset, project)}
              role="button"
              tabIndex={isCenter ? 0 : -1}
            >
              <div className="strand-card-bevel" aria-hidden="true" />
              <div className="strand-card-inner">
                <div className="strand-card-top font-mono">
                  <span>{project.index}</span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="card-live-badge"
                    onClick={(e) => e.stopPropagation()}
                  >
                    LIVE &#8599;
                  </a>
                  <span>{project.year}</span>
                </div>

                <ProjectThumbArt type={project.visualType} accent={project.accent} />

                <div className="strand-card-bottom">
                  <div className="strand-card-title">{project.title}</div>
                  <div className="strand-card-disc font-mono">
                    {project.discipline}
                  </div>
                  <div className="strand-card-rule" />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Right Column: Hairline-Connected Active Project Callout */}
      <div className="strand-callout">
        <div className="strand-connector" aria-hidden="true" />

        <div className="strand-callout-body">
          <div className="strand-callout-meta font-mono">
            <span>{activeProject.index}</span>
            <span className="meta-slash">/</span>
            <span>{activeProject.discipline}</span>
            <span className="meta-slash">/</span>
            <span>{activeProject.year}</span>
          </div>

          <h1
            className="strand-callout-title"
            onClick={() =>
              window.open(activeProject.liveUrl, '_blank', 'noopener,noreferrer')
            }
          >
            {activeProject.title}
          </h1>

          <p className="strand-callout-desc">{activeProject.shortDesc}</p>

          <div className="strand-callout-actions font-mono">
            <a
              href={activeProject.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="callout-action-link"
            >
              LIVE WEBSITE &#8599;
            </a>
            <a
              href={activeProject.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="callout-action-link"
            >
              GITHUB REPO &#8599;
            </a>
            <button
              type="button"
              className="callout-action-btn"
              onClick={() => onSelectProject(activeProject)}
            >
              CASE STUDY
            </button>
          </div>

          <div className="strand-nav-hint font-mono">
            <span>SCROLL / &uarr; &darr; TO NAVIGATE &bull; {activeProject.index} / {String(total).padStart(2, '0')}</span>
          </div>
        </div>
      </div>

      {/* Right Edge Vertical Strand Dots */}
      <div className="strand-dots" aria-label="Project selector">
        {PROJECTS.map((p, idx) => (
          <button
            key={p.slug}
            type="button"
            className={`strand-dot ${idx === activeIdx ? 'active' : ''}`}
            onClick={() => { targetRef.current = idx; }}
            title={`${p.index} ${p.title}`}
            aria-label={`Jump to ${p.title}`}
          />
        ))}
      </div>
    </section>
  );
}
