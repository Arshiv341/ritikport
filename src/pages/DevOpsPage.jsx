import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { portfolioContent } from '../data/portfolioContent';
import { Reveal } from '../components/Reveal';
import { Magnetic } from '../components/Magnetic';
import { Marquee } from '../components/Marquee';
import { ProjectShowcase } from '../components/ProjectShowcase';
import { ContactSection } from '../components/ContactSection';
import { AnimatedDivider, SplitHeadline } from '../components/MotionPrimitives';

export default function DevOpsPage() {
  const { person, resumes, devops, softwareDeveloper } = portfolioContent;
  const [toolboxTab, setToolboxTab] = useState('All');

  const heroMx = useMotionValue(0);
  const heroMy = useMotionValue(0);
  const spotX = useMotionValue(-500);
  const spotY = useMotionValue(-500);
  const parallaxX = useSpring(heroMx, { stiffness: 120, damping: 24 });
  const parallaxY = useSpring(heroMy, { stiffness: 120, damping: 24 });
  const smoothSpotX = useSpring(spotX, { stiffness: 180, damping: 28 });
  const smoothSpotY = useSpring(spotY, { stiffness: 180, damping: 28 });

  useEffect(() => {
    document.title = 'Ritik Tiwari — DevOps Engineer';
  }, []);

  const handleHeroMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    heroMx.set(-nx * 28);
    heroMy.set(-ny * 18);
  };

  const showUsed = toolboxTab === 'All' || toolboxTab === 'Used in a project';
  const showPractised = toolboxTab === 'All' || toolboxTab === 'Practised';
  const showLearning = toolboxTab === 'All' || toolboxTab === 'Learning';

  return (
    <div className="devops-animated-grid">
      <main id="main-content" className="site-container editorial-page">
        {/* HERO (Matches Software Developer composition & typography) */}
        <section
          id="whoami"
          className="editorial-section editorial-grid hero-stage"
          onMouseMove={handleHeroMouseMove}
        >
          <motion.div
            className="hero-spotlight"
            style={{ left: smoothSpotX, top: smoothSpotY }}
            aria-hidden="true"
          />
          <motion.div
            className="hero-parallax-bg"
            style={{ x: parallaxX, y: parallaxY }}
            aria-hidden="true"
          >
            INFRASTRUCTURE
          </motion.div>

          <div className="col-main" style={{ position: 'relative', zIndex: 1 }}>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="editorial-kicker mono-kicker"
            >
              $ whoami · DevOps &amp; Cloud Operations
            </motion.p>

            <SplitHeadline
              text="Reliable Linux, containers, and automated deployment pipelines."
              className="editorial-h1"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="editorial-lead"
            >
              {devops.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.4 }}
              className="editorial-actions"
            >
              <Magnetic>
                <a
                  href={resumes.devops}
                  download="Ritik_Tiwari_DevOps_Resume.pdf"
                  className="editorial-btn editorial-btn-primary"
                >
                  Download DevOps Resume (PDF)
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#devops-contact" className="editorial-btn">
                  Contact
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.2 }}
            className="col-meta editorial-meta-block"
            style={{ position: 'relative', zIndex: 1 }}
          >
            <dl className="editorial-dl">
              <div>
                <dt>Location</dt>
                <dd>{person.shortLocation}</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>B.Tech IT, ABES Engineering College (2023–2027)</dd>
              </div>
              <div>
                <dt>Last Verified</dt>
                <dd className="badge-warn">{devops.lastVerified}</dd>
              </div>
              <div>
                <dt>Profiles</dt>
                <dd className="editorial-inline-links">
                  <a href={person.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={person.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </dd>
              </div>
            </dl>

            <nav className="editorial-quick-nav" aria-label="On this page">
              <a href="#infra-projects" className="editorial-quick-link">
                01. Infrastructure Projects →
              </a>
              <a href="#evalai-status" className="editorial-quick-link">
                02. systemctl status evalai →
              </a>
              <a href="#toolbox" className="editorial-quick-link">
                03. cat toolbox →
              </a>
              <a href="#incidents" className="editorial-quick-link">
                04. cat incidents/ →
              </a>
              <a href="#devops-contact" className="editorial-quick-link">
                05. contact →
              </a>
            </nav>
          </motion.aside>
        </section>

        <Marquee
          items={[
            'Linux (Ubuntu / Kali)',
            'Bash Scripting',
            'Docker',
            'Docker Compose',
            'Jenkins',
            'GitHub Actions',
            'AWS EC2',
            'Nginx',
            'Apache',
            'SSH',
            'Kubernetes Basics',
          ]}
        />

        {/* INFRASTRUCTURE & DEPLOYMENT SHOWCASES */}
        <section id="infra-projects" className="editorial-section">
          <Reveal className="editorial-grid">
            <div className="col-main">
              <p className="editorial-kicker mono-kicker">$ git log --oneline</p>
              <h2 className="editorial-h2">Infrastructure &amp; Deployment Work</h2>

              <div className="infra-flow" aria-label="Deployment pipeline flow">
                <span className="infra-node">Git Push</span>
                <span className="infra-wire" aria-hidden="true" />
                <span className="infra-node">Jenkins / GitHub Actions</span>
                <span className="infra-wire" aria-hidden="true" />
                <span className="infra-node">Docker Build</span>
                <span className="infra-wire" aria-hidden="true" />
                <span className="infra-node">AWS EC2 / Render</span>
              </div>

              <div className="editorial-stack">
                {devops.projectsAndLog.map((entry, idx) => {
                  const isEvalAI = entry.title.startsWith('EvalAI');
                  return (
                    <ProjectShowcase
                      key={entry.hash}
                      indexLabel={`0${idx + 1}`}
                      kicker={`commit ${entry.hash} · ${entry.type}`}
                      title={entry.title}
                      domain={isEvalAI ? 'home.evalai.dev' : undefined}
                      screenshot={isEvalAI ? softwareDeveloper.evalai.screenshot : null}
                      screenshotHref={isEvalAI ? '/work/evalai' : undefined}
                      isInternalHref={isEvalAI}
                      bullets={entry.details}
                      technologies={entry.stack.split(' | ')}
                      actions={[
                        ...(isEvalAI
                          ? [{ label: 'Read case study →', to: '/work/evalai', primary: true }]
                          : []),
                        ...(entry.liveUrl ? [{ label: 'Live →', href: entry.liveUrl }] : []),
                        ...(entry.githubUrl
                          ? [{ label: 'GitHub →', href: entry.githubUrl, primary: !isEvalAI }]
                          : []),
                      ]}
                    />
                  );
                })}
              </div>
            </div>

            <aside className="col-meta editorial-meta-block">
              <dl className="editorial-dl">
                <div>
                  <dt>Experience</dt>
                  <dd>
                    Project Intern / Software Engineer Intern — ABES Engineering College (2026 – Present)
                  </dd>
                </div>
                <div>
                  <dt>Switch Identity</dt>
                  <dd>
                    <Link to="/">View Software Developer portfolio →</Link>
                  </dd>
                </div>
              </dl>
            </aside>
          </Reveal>
        </section>

        <AnimatedDivider className="animated-divider" />

        {/* SYSTEMCTL STATUS EVALAI */}
        <section id="evalai-status" className="editorial-section">
          <Reveal className="editorial-grid">
            <div className="col-main">
              <p className="editorial-kicker mono-kicker">$ systemctl status evalai</p>
              <h2 className="editorial-h2">Production Service Overview</h2>

              <div className="editorial-entry" data-cursor="project">
                <p style={{ margin: '0 0 var(--space-12) 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="status-dot" aria-hidden="true" />
                  <strong>{devops.evalaiStatus.serviceName}</strong>
                  <span className="badge-ok">({devops.evalaiStatus.state})</span>
                </p>
                <p className="editorial-muted" style={{ margin: '0 0 var(--space-12) 0' }}>
                  {devops.evalaiStatus.stack}
                </p>
                <ul className="editorial-bullets">
                  {devops.evalaiStatus.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
                <div className="editorial-actions">
                  <Magnetic>
                    <Link to="/work/evalai" className="editorial-btn editorial-btn-primary">
                      Read EvalAI case study →
                    </Link>
                  </Magnetic>
                  <Magnetic>
                    <a
                      href={devops.evalaiStatus.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-btn"
                    >
                      Open home.evalai.dev →
                    </a>
                  </Magnetic>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <AnimatedDivider className="animated-divider" />

        {/* TOOLBOX */}
        <section id="toolbox" className="editorial-section">
          <Reveal className="editorial-grid">
            <div className="col-main">
              <p className="editorial-kicker mono-kicker">$ cat toolbox</p>
              <h2 className="editorial-h2">Technical Toolbox</h2>

              <div className="editorial-filter-bar" role="group" aria-label="Filter toolbox categories">
                {['All', 'Used in a project', 'Practised', 'Learning'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={toolboxTab === tab}
                    onClick={() => setToolboxTab(tab)}
                    className="editorial-filter-btn"
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={toolboxTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="editorial-stack"
                >
                  {showUsed && (
                    <div className="editorial-entry">
                      <h3 className="editorial-h3">Used in a project</h3>
                      <ul className="editorial-bullets">
                        {devops.toolbox.usedInProject.map((tool) => (
                          <li key={tool}>{tool}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {showPractised && (
                    <div className="editorial-entry">
                      <h3 className="editorial-h3">Practised</h3>
                      <ul className="editorial-bullets">
                        {devops.toolbox.practised.map((tool) => (
                          <li key={tool}>{tool}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {showLearning && (
                    <div className="editorial-entry">
                      <h3 className="editorial-h3">Learning</h3>
                      <ul className="editorial-bullets">
                        {devops.toolbox.learning.map((tool) => (
                          <li key={tool}>{tool}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <aside className="col-meta editorial-meta-block">
              <h3 className="editorial-h3">Certifications</h3>
              <ul className="editorial-meta-list">
                {person.certifications.map((cert) => (
                  <li key={cert.name}>{cert.name}</li>
                ))}
              </ul>
              <p className="badge-warn" style={{ marginTop: 'var(--space-16)', fontSize: '14px' }}>
                AZ-900: {devops.az900Status}
              </p>
            </aside>
          </Reveal>
        </section>

        <AnimatedDivider className="animated-divider" />

        {/* INCIDENTS */}
        <section id="incidents" className="editorial-section">
          <Reveal className="editorial-grid">
            <div className="col-main">
              <p className="editorial-kicker mono-kicker">$ cat incidents/</p>
              <h2 className="editorial-h2">Incident Documentation</h2>
              <p className="editorial-muted">
                Structured as Symptom, Cause, Fix, and Lesson. Unverified items are marked TODO until confirmed against project logs.
              </p>

              <div className="editorial-stack">
                {devops.incidents.map((inc) => (
                  <article key={inc.id} className="editorial-entry">
                    <h3 className="editorial-h3">
                      <span className="badge-fail">[TODO]</span> {inc.title}
                    </h3>
                    <p style={{ margin: '0 0 var(--space-4) 0' }}>
                      <strong className="editorial-muted">Symptom:</strong> {inc.symptom}
                    </p>
                    <p style={{ margin: '0 0 var(--space-4) 0' }}>
                      <strong className="editorial-muted">Cause:</strong> {inc.cause}
                    </p>
                    <p style={{ margin: '0 0 var(--space-4) 0' }}>
                      <strong className="editorial-muted">Fix:</strong> {inc.fix}
                    </p>
                    <p style={{ margin: 0 }}>
                      <strong className="editorial-muted">Lesson:</strong> {inc.lesson}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <AnimatedDivider className="animated-divider" />

        {/* SHARED CONTACT SECTION */}
        <ContactSection
          id="devops-contact"
          kicker="$ contact"
          heading="Connect for DevOps & Cloud Roles"
          formName="contact-devops"
          person={person}
          showPhone
        />
      </main>
    </div>
  );
}
