import { useEffect, useState } from 'react';
import { ABOUT_SECTIONS, PROFILE, PROJECTS } from '../data/portfolioData';
import GlassMark3D from './GlassMark3D';

export default function AboutView({ onBackToWork }) {
  const [docked, setDocked] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const onScroll = () => {
      setDocked(window.scrollY > 340);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <article className="about-page">
      {/* Live 3D Refractive Glass "A" Emblem (Hero -> Docked Bottom-Right) */}
      <GlassMark3D docked={docked} />

      {/* Hero Stage */}
      <section className="about-hero-stage">
        <div className="about-visual-frame">
          <div className="about-visual-grid" />
          <span className="about-scroll-hint font-mono">SCROLL</span>
        </div>

        <h1 className="about-hero-headline">{PROFILE.fullTitle}</h1>
        <p className="about-hero-sub">{PROFILE.subheadline}</p>
      </section>

      {/* Numbered Editorial Sections 01 - 05 */}
      {ABOUT_SECTIONS.map((sec) => (
        <section key={sec.num} className="about-editorial-sec">
          <div className="about-sec-num font-mono">{sec.num}</div>
          <h2 className="about-sec-title">{sec.title}</h2>
          <p className="about-sec-body">{sec.body}</p>
        </section>
      ))}

      {/* 06 LIVE WEBSITES */}
      <section className="about-editorial-sec">
        <div className="case-section-label font-mono">
          <span>06</span>
          <span>LIVE WEBSITES</span>
        </div>
        <h2 className="about-sec-title">Shipped &amp; Live Projects.</h2>
        <div className="about-live-list">
          {PROJECTS.map((p) => (
            <div key={p.slug} className="about-live-row">
              <div>
                <strong>{p.title}</strong>
                <div className="font-mono" style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)' }}>
                  {p.discipline}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a href={p.liveUrl} target="_blank" rel="noreferrer" className="copy-pill font-mono" style={{ textDecoration: 'none' }}>
                  LIVE SITE &#8599;
                </a>
                <a href={p.repoUrl} target="_blank" rel="noreferrer" className="copy-pill font-mono" style={{ textDecoration: 'none' }}>
                  GITHUB &#8599;
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 07 CONTACT */}
      <section className="about-editorial-sec">
        <div className="case-section-label font-mono">
          <span>07</span>
          <span>CONTACT</span>
        </div>
        <h2 className="about-sec-title">Let&apos;s make something together.</h2>

        <div className="about-contact-row">
          <a href={`mailto:${PROFILE.email}`} className="about-email-link">
            {PROFILE.email}
          </a>
          <button type="button" className="copy-pill font-mono" onClick={copyEmail}>
            {copied ? 'COPIED' : 'COPY'}
          </button>
        </div>

        <div className="about-socials font-mono">
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            LINKEDIN
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            GITHUB
          </a>
          <a href={`tel:${PROFILE.phone}`}>{PROFILE.phone}</a>
        </div>
      </section>

      {/* 08 NEXT / RETURN */}
      <section className="about-editorial-sec about-next-sec">
        <div className="case-section-label font-mono">
          <span>08</span>
          <span>NEXT</span>
        </div>
        <button type="button" className="about-return-btn" onClick={onBackToWork}>
          <span className="about-return-title">Back to the work</span>
          <span className="about-return-sub font-mono">TAP TO RETURN</span>
        </button>
      </section>
    </article>
  );
}
