import { useEffect } from 'react';
import { PROJECTS } from '../data/portfolioData';
import ProjectThumbArt from './ProjectThumbArt';

export default function ProjectDetail({ project, onBack, onSelectProject }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [project.slug]);

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <article className="case-study">
      <div className="case-hero">
        <button type="button" className="back-link font-mono" onClick={onBack}>
          &lt; BACK TO THE WORK
        </button>

        <div className="glass-hero-card" style={{ '--card-accent': project.accent }}>
          <div className="strand-card-bevel" aria-hidden="true" />
          <div className="glass-hero-top font-mono">
            <span>
              {project.index} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
            <span>{project.year}</span>
          </div>

          <div className="glass-hero-client font-mono">
            {project.client.toUpperCase()}
          </div>

          <h1 className="glass-hero-title">{project.title}</h1>
          <p className="glass-hero-summary">{project.shortDesc}</p>

          <div className="glass-hero-meta font-mono">
            <div>
              <span className="meta-label">CONTEXT</span>
              <span className="meta-val">{project.client}</span>
            </div>
            <div>
              <span className="meta-label">DISCIPLINE</span>
              <span className="meta-val">{project.discipline}</span>
            </div>
            <div>
              <span className="meta-label">YEAR</span>
              <span className="meta-val">{project.year}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 01 OVERVIEW */}
      <section className="case-section">
        <div className="case-section-label font-mono">
          <span>01</span>
          <span>OVERVIEW</span>
        </div>
        <div className="case-narrative">
          {project.overview.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      {/* 02 VISUAL PREVIEW */}
      <section className="case-section">
        <div className="case-section-label font-mono">
          <span>02</span>
          <span>SYSTEM PREVIEW</span>
        </div>
        <div className="case-visual-frame">
          <ProjectThumbArt type={project.visualType} accent={project.accent} />
        </div>
      </section>

      {/* 03 HIGHLIGHTS & STACK */}
      <section className="case-section">
        <div className="case-section-label font-mono">
          <span>03</span>
          <span>HIGHLIGHTS &amp; STACK</span>
        </div>
        <div className="case-highlights">
          <ul>
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className="case-tech-row font-mono">
            {project.tech.map((t) => (
              <span key={t} className="case-tech-pill">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 04 LINKS */}
      <section className="case-section">
        <div className="case-section-label font-mono">
          <span>04</span>
          <span>LINKS</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="case-repo-link"
          >
            <span className="case-repo-title">Visit live website &#8599;</span>
            <span className="case-repo-sub font-mono">
              {project.liveUrl.replace('https://', '').toUpperCase()}
            </span>
          </a>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="case-repo-link"
          >
            <span className="case-repo-title">View source on GitHub &#8599;</span>
            <span className="case-repo-sub font-mono">
              {project.repoUrl.replace('https://', '').toUpperCase()}
            </span>
          </a>
        </div>
      </section>

      {/* 05 NEXT PROJECT */}
      <section className="case-next">
        <div className="case-section-label font-mono">
          <span>05</span>
          <span>NEXT PROJECT</span>
        </div>
        <button
          type="button"
          className="next-project-btn"
          onClick={() => onSelectProject(nextProject)}
        >
          <span className="next-project-title">
            <span
              className="next-dot"
              style={{ backgroundColor: nextProject.accent }}
            />
            {nextProject.title} &#8599;
          </span>
          <span className="next-project-sub font-mono">
            {nextProject.client.toUpperCase()} / {nextProject.discipline}
          </span>
        </button>
      </section>

      <footer className="case-footer font-mono">
        <button type="button" className="back-link" onClick={onBack}>
          &lt; BACK TO THE WORK
        </button>
        <span>AKSHIT</span>
      </footer>
    </article>
  );
}
