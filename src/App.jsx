import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Flame,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Sparkles,
  Terminal,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import {
  EDUCATION,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  SKILL_CATEGORIES,
  STATS,
} from './data/portfolioData';
import Symbiote3DScene from './components/Symbiote3DScene';
import SymbioteLoader from './components/SymbioteLoader';
import Tilt3DCard from './components/Tilt3DCard';

const SKILL_ICONS = {
  Code2,
  Globe,
  Sparkles,
  Cpu,
  Wrench,
  Users,
};

function GitHubIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function VenomEyesMark({ size = 28 }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.4)}
      viewBox="0 0 180 64"
      fill="none"
      aria-hidden="true"
    >
      <path d="M12 14C34 20 56 32 76 52C52 54 24 44 12 14Z" fill="#ffffff" />
      <path d="M168 14C146 20 124 32 104 52C128 54 156 44 168 14Z" fill="#ffffff" />
    </svg>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [overdrive, setOverdrive] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNav, setActiveNav] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedField, setCopiedField] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);

      const sections = ['about', 'skills', 'projects', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220 && rect.bottom >= 140) {
            setActiveNav(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${contactForm.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const navItems = [
    { id: 'about', label: '01 ORIGIN', href: '#about' },
    { id: 'skills', label: '02 ARSENAL', href: '#skills' },
    { id: 'projects', label: '03 MISSIONS', href: '#projects' },
    { id: 'contact', label: '04 SIGNAL', href: '#contact' },
  ];

  return (
    <>
      {!loaded && <SymbioteLoader onDone={() => setLoaded(true)} />}

      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* 3D Venom Symbiote WebGL World */}
      <Symbiote3DScene overdrive={overdrive} />
      <div className="ambient-bg" aria-hidden="true" />

      {/* Forged.build-style Floating Pill Header */}
      <header className="strand-header">
        <a href="#top" className="strand-brand">
          <VenomEyesMark size={30} />
          <span>AKSHIT</span>
        </a>

        <nav className="strand-pill-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`strand-pill-link ${activeNav === item.id ? 'active' : ''}`}
              onClick={() => setActiveNav(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className={`overdrive-btn ${overdrive ? 'active' : ''}`}
            onClick={() => setOverdrive((o) => !o)}
            title="Toggle Symbiote Overdrive"
          >
            <Flame size={14} />
            <span>{overdrive ? 'OVERDRIVE ON' : 'SYMBIOTE'}</span>
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="GitHub"
          >
            <GitHubIcon size={17} />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={17} />
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="strand-pill-link"
            onClick={() => {
              setActiveNav(item.id);
              setMobileMenuOpen(false);
            }}
          >
            {item.label}
          </a>
        ))}
      </div>

      <main id="top" className="container">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-grid">
            <div>
              <div className="symbiote-tag">
                <span className="pulse-dot" />
                <span>SYMBIOTE HOST // OPEN TO SOFTWARE ROLES</span>
              </div>

              <h1 className="hero-title">
                WE ARE <span className="venom-text">{PROFILE.name.toUpperCase()}.</span>
                <br />
                FORGED IN 3D, AI &amp; CODE.
              </h1>

              <p className="hero-subtitle">{PROFILE.tagline}</p>

              <div className="hero-cta">
                <a href="#projects" className="btn-primary">
                  <span>EXPLORE MISSIONS</span>
                  <ArrowUpRight size={17} />
                </a>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setOverdrive((o) => !o)}
                >
                  <Flame size={16} />
                  <span>{overdrive ? 'CALM SYMBIOTE' : 'UNLEASH OVERDRIVE'}</span>
                </button>
              </div>

              <div
                className="font-mono"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '18px',
                  color: 'var(--text-muted)',
                  fontSize: '0.8rem',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={14} /> {PROFILE.location}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <GraduationCap size={14} /> Chitkara University (9.4 CGPA)
                </span>
              </div>
            </div>

            {/* 3D Venom Terminal Stage */}
            <div className="hero-3d-stage">
              <div className="floating-3d-pill top-right">
                <VenomEyesMark size={20} />
                <span>WEBGL SYMBIOTE</span>
              </div>
              <div className="floating-3d-pill bottom-left">
                <Cpu size={14} />
                <span>HOST CGPA: 9.4</span>
              </div>

              <Tilt3DCard className="terminal-card" intensity={9}>
                <div className="terminal-header">
                  <div className="terminal-dots">
                    <span style={{ background: '#ff1e42' }} />
                    <span style={{ background: '#ffffff' }} />
                    <span style={{ background: '#64748b' }} />
                  </div>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.74rem',
                      color: '#94a3b8',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <Terminal size={13} /> symbiote.host.json
                  </span>
                </div>
                <pre className="terminal-body depth-pop">
                  <code>
                    <span className="t-cmt">// Earth-616 Developer Dossier</span>
                    {'\n'}
                    {'{'}
                    {'\n  '}
                    <span className="t-key">&quot;host&quot;</span>:{' '}
                    <span className="t-str">&quot;Akshit&quot;</span>,
                    {'\n  '}
                    <span className="t-key">&quot;origin&quot;</span>:{' '}
                    <span className="t-str">&quot;BCA @ Chitkara Univ.&quot;</span>,
                    {'\n  '}
                    <span className="t-key">&quot;cgpa&quot;</span>:{' '}
                    <span className="t-num">9.4</span>,
                    {'\n  '}
                    <span className="t-key">&quot;exchange&quot;</span>:{' '}
                    <span className="t-str">&quot;Telkom Univ., Indonesia&quot;</span>,
                    {'\n  '}
                    <span className="t-key">&quot;arsenal&quot;</span>: [
                    <span className="t-str">&quot;React&quot;</span>,{' '}
                    <span className="t-str">&quot;Three.js&quot;</span>,{' '}
                    <span className="t-str">&quot;Python&quot;</span>,{' '}
                    <span className="t-str">&quot;C++&quot;</span>],
                    {'\n  '}
                    <span className="t-key">&quot;mode&quot;</span>:{' '}
                    <span className="t-str">
                      &quot;{overdrive ? 'VENOM_OVERDRIVE' : 'OBSIDIAN_STEALTH'}&quot;
                    </span>
                    {'\n'}
                    {'}'}
                  </code>
                </pre>
              </Tilt3DCard>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="stats-grid">
            {STATS.map((stat) => (
              <Tilt3DCard key={stat.label} className="glass-card stat-card" intensity={9}>
                <span className="stat-value venom-text depth-pop">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </Tilt3DCard>
            ))}
          </div>
        </section>

        {/* About & Education */}
        <section id="about" className="section">
          <div className="section-header">
            <div className="section-eyebrow">
              <Sparkles size={14} />
              <span>01 // Origin Story</span>
            </div>
            <h2 className="section-title">Academic Rigor &amp; Global Exchange</h2>
            <p className="section-desc">
              Combining strong computer science fundamentals with AI-accelerated
              engineering and international team collaboration.
            </p>
          </div>

          <div className="about-grid">
            <Tilt3DCard className="glass-card about-card" intensity={6}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 14 }}>
                Host Profile
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
                {PROFILE.summary}
              </p>

              <div
                style={{
                  paddingTop: 16,
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 10,
                  alignItems: 'center',
                }}
              >
                <span
                  className="font-mono"
                  style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}
                >
                  LANGUAGES:
                </span>
                {PROFILE.languages.map((lang) => (
                  <span key={lang} className="chip">
                    {lang}
                  </span>
                ))}
              </div>
            </Tilt3DCard>

            <Tilt3DCard className="glass-card about-card" intensity={6}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 4 }}>
                Education &amp; International Exchange
              </h3>
              {EDUCATION.map((edu) => (
                <div key={edu.institution} className="edu-item">
                  <div className="edu-top">
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>
                        {edu.institution}
                      </div>
                      <div style={{ fontSize: '0.88rem', color: '#ff6b81', fontWeight: 500 }}>
                        {edu.degree}
                      </div>
                    </div>
                    <span className="edu-badge">{edu.metric}</span>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    {edu.description}
                  </p>
                </div>
              ))}
            </Tilt3DCard>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section">
          <div className="section-header">
            <div className="section-eyebrow">
              <Code2 size={14} />
              <span>02 // Symbiote Arsenal</span>
            </div>
            <h2 className="section-title">Skills &amp; Technologies</h2>
            <p className="section-desc">
              From C/C++ and Python networking to React, Three.js 3D experiences,
              and AI-powered automation workflows.
            </p>
          </div>

          <div className="skills-grid">
            {SKILL_CATEGORIES.map((category) => {
              const IconComp = SKILL_ICONS[category.icon] || Code2;
              return (
                <Tilt3DCard key={category.id} className="glass-card skill-card" intensity={7}>
                  <div className="skill-card-head depth-pop">
                    <div className="skill-icon-wrap">
                      <IconComp size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>
                      {category.title}
                    </h3>
                  </div>
                  <div className="chip-wrap">
                    {category.items.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="section-header">
            <div className="section-eyebrow">
              <Terminal size={14} />
              <span>03 // Completed Missions</span>
            </div>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-desc">
              Click any mission card to inspect implementation highlights and
              technologies used.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Project categories">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <Tilt3DCard
                key={project.id}
                className="glass-card project-card"
                intensity={8}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
              >
                <div>
                  <div className="project-top-bar">
                    <span className="project-badge">{project.badge}</span>
                    <ExternalLink size={16} color="var(--text-muted)" />
                  </div>
                  <h3 className="project-title depth-pop">{project.title}</h3>
                  <p className="project-desc">{project.shortDesc}</p>
                  <div className="chip-wrap">
                    {project.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-footer">
                  <span>{project.category}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    INSPECT <ArrowUpRight size={14} />
                  </span>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="section-header">
            <div className="section-eyebrow">
              <Mail size={14} />
              <span>04 // Transmit Signal</span>
            </div>
            <h2 className="section-title">Get in Touch</h2>
            <p className="section-desc">
              Open for software internships, full-stack builds, and AI projects.
            </p>
          </div>

          <div className="contact-grid">
            <div className="glass-card contact-card">
              <h3 style={{ fontSize: '1.2rem', marginBottom: 6 }}>
                Direct Channels
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Click to copy my contact details or connect on LinkedIn &amp; GitHub.
              </p>

              <div className="contact-row">
                <div className="contact-row-left">
                  <Mail size={18} color="#ff1e42" />
                  <span className="contact-row-text">{PROFILE.email}</span>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email"
                >
                  {copiedField === 'email' ? (
                    <Check size={16} color="var(--accent-emerald)" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>

              <div className="contact-row">
                <div className="contact-row-left">
                  <Phone size={18} color="#ff1e42" />
                  <span className="contact-row-text">{PROFILE.phone}</span>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  aria-label="Copy phone"
                >
                  {copiedField === 'phone' ? (
                    <Check size={16} color="var(--accent-emerald)" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <LinkedInIcon size={17} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <GitHubIcon size={17} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <form className="glass-card contact-card" onSubmit={handleContactSubmit}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: 14 }}>
                Send a Quick Message
              </h3>

              <div className="form-group">
                <label className="form-label" htmlFor="c-name">
                  YOUR NAME
                </label>
                <input
                  id="c-name"
                  className="form-input"
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, name: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="c-email">
                  YOUR EMAIL
                </label>
                <input
                  id="c-email"
                  className="form-input"
                  type="email"
                  required
                  placeholder="jane@company.com"
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, email: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="c-msg">
                  MESSAGE
                </label>
                <textarea
                  id="c-msg"
                  className="form-input"
                  rows={3}
                  required
                  placeholder="Hi Akshit, I'd love to discuss an opportunity..."
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, message: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <Send size={16} />
                <span>Send via Email Client</span>
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name} // SYMBIOTE 3D EDITION
          </span>
          <div style={{ display: 'flex', gap: 18 }}>
            <a href="#about" className="strand-pill-link" style={{ padding: 0 }}>
              ORIGIN
            </a>
            <a href="#projects" className="strand-pill-link" style={{ padding: 0 }}>
              MISSIONS
            </a>
            <a href="#contact" className="strand-pill-link" style={{ padding: 0 }}>
              SIGNAL
            </a>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            className="glass-card modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-top-bar">
              <span className="project-badge">{selectedProject.badge}</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <h3
              id="modal-project-title"
              style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 8 }}
            >
              {selectedProject.title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
              {selectedProject.shortDesc}
            </p>

            <ul className="modal-list">
              {selectedProject.highlights.map((item) => (
                <li key={item}>
                  <Check
                    size={17}
                    color="var(--accent-venom)"
                    style={{ flexShrink: 0, marginTop: 3 }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="chip-wrap">
              {selectedProject.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
