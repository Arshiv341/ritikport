import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import SiteHeader from './components/SiteHeader';
import SoftwareDeveloperPage from './pages/SoftwareDeveloperPage';
import DevOpsPage from './pages/DevOpsPage';
import EvalAICaseStudyPage from './pages/EvalAICaseStudyPage';
import SuzuAssistant from './components/SuzuAssistant';
import CustomCursor from './components/CustomCursor';
import { FloatingParticles } from './components/FloatingParticles';

function AppShell() {
  const location = useLocation();
  const isDevOps = location.pathname.startsWith('/devops');

  // Smooth anchor scrolling respecting prefers-reduced-motion and sticky header offset
  useEffect(() => {
    const onAnchorClick = (e) => {
      const target = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const dest = document.querySelector(hash);
      if (!dest) return;
      e.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      dest.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      window.history.replaceState(null, '', hash);
    };

    document.addEventListener('click', onAnchorClick);
    return () => document.removeEventListener('click', onAnchorClick);
  }, []);

  return (
    <div className={isDevOps ? 'theme-devops' : 'theme-software'}>
      <FloatingParticles />
      <CustomCursor />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<SoftwareDeveloperPage />} />
            <Route path="/devops" element={<DevOpsPage />} />
            <Route path="/work/evalai" element={<EvalAICaseStudyPage />} />
            <Route path="/software-developer" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <SuzuAssistant />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
