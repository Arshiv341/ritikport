import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Magnetic } from './Magnetic';

export default function SiteHeader() {
  const { pathname } = useLocation();
  const isDevOps = pathname.startsWith('/devops');
  const isSoftware = pathname === '/' || pathname.startsWith('/work');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  const handleAskSuzu = () => {
    window.dispatchEvent(new CustomEvent('suzu:toggle'));
  };

  return (
    <header className="site-header">
      <div className="site-container site-header-inner">
        <div className="site-brand-group">
          <Link to="/" className="site-brand">
            Ritik Tiwari
          </Link>
          <span className="site-status-tag">
            <span className="status-dot" aria-hidden="true" />
            <span>B.Tech IT &apos;27</span>
          </span>
        </div>

        <nav className="site-nav" aria-label="Primary navigation">
          <div className="profile-switch">
            <Link
              to="/"
              className="nav-text-link"
              aria-current={isSoftware ? 'page' : undefined}
            >
              <span>Software</span>
              {isSoftware && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="nav-active-bar"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </Link>
            <span className="nav-divider" aria-hidden="true">
              /
            </span>
            <Link
              to="/devops"
              className="nav-text-link"
              aria-current={isDevOps ? 'page' : undefined}
            >
              <span>DevOps</span>
              {isDevOps && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="nav-active-bar"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </Link>
          </div>

          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={handleAskSuzu}
              className="ask-suzu-btn"
              aria-label="Ask Suzu (press slash)"
            >
              <span>Ask Suzu</span>
              <kbd className="suzu-kbd" aria-hidden="true">
                /
              </kbd>
            </button>
          </Magnetic>
        </nav>
      </div>
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX }}
        aria-hidden="true"
      />
    </header>
  );
}
