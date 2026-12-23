import { useState } from 'react';
import ForgedLoader from './components/ForgedLoader';
import StarfieldCanvas from './components/StarfieldCanvas';
import ProjectStrand from './components/ProjectStrand';
import ProjectDetail from './components/ProjectDetail';
import AboutView from './components/AboutView';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState('work'); // 'work' | 'about'
  const [selectedProject, setSelectedProject] = useState(null);

  const isAbout = view === 'about';

  const handleGoHome = () => {
    setSelectedProject(null);
    setView('work');
  };

  return (
    <div className="forged-root">
      {!loaded && <ForgedLoader onDone={() => setLoaded(true)} />}

      {/* Full-Viewport 3D Deep-Space Starfield */}
      <StarfieldCanvas
        accentColor={selectedProject?.accent || '#ffffff'}
        mode={selectedProject ? 'detail' : 'strand'}
      />

      {/* Exact Forged.build Fixed Header (StrandNav) */}
      <header className="StrandNav">
        <div className="bar v-pill">
          <button
            type="button"
            className="home"
            onClick={handleGoHome}
            aria-label="Akshit Home"
          >
            <svg
              className="logo"
              viewBox="0 0 132 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Beveled Geometric A Mark */}
              <path
                d="M12 3L22 25H17.2L15 19.6H9L6.8 25H2L12 3ZM10.4 15.8H13.6L12 11.4L10.4 15.8Z"
                fill="#FFFFFF"
              />
              <text
                x="32"
                y="21"
                fill="#FFFFFF"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="19"
                fontWeight="600"
                letterSpacing="-0.03em"
              >
                akshit
              </text>
            </svg>
          </button>

          <nav className="nav" aria-label="Primary">
            <span
              className="pill"
              style={{
                transform: isAbout ? 'translateX(100%)' : 'translateX(0%)',
              }}
              aria-hidden="true"
            />
            <button
              type="button"
              className={`link ${!isAbout ? 'active' : ''}`}
              onClick={handleGoHome}
            >
              WORK
            </button>
            <button
              type="button"
              className={`link ${isAbout ? 'active' : ''}`}
              onClick={() => {
                setSelectedProject(null);
                setView('about');
              }}
            >
              ABOUT
            </button>
          </nav>
        </div>
      </header>

      {/* Active Route View */}
      <main className="stage-main">
        {isAbout ? (
          <AboutView onBackToWork={handleGoHome} />
        ) : selectedProject ? (
          <ProjectDetail
            project={selectedProject}
            onBack={() => setSelectedProject(null)}
            onSelectProject={(proj) => setSelectedProject(proj)}
          />
        ) : (
          <ProjectStrand onSelectProject={(proj) => setSelectedProject(proj)} />
        )}
      </main>
    </div>
  );
}
