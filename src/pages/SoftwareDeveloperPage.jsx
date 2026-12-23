import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { portfolioContent } from '../data/portfolioContent';
import { Reveal } from '../components/Reveal';
import { Magnetic } from '../components/Magnetic';
import { Marquee } from '../components/Marquee';
import { ProjectShowcase } from '../components/ProjectShowcase';
import { ContactSection } from '../components/ContactSection';
import {
  AnimatedDivider,
  ClipRevealImage,
  SplitHeadline,
} from '../components/MotionPrimitives';

const PIPELINE_STEPS = [
  'PDF Upload',
  'Google Vision OCR',
  'Gemini AI',
  'Async Queue',
  'MongoDB',
  'ExcelJS & Analytics',
];

export default function SoftwareDeveloperPage() {
  const { person, resumes, softwareDeveloper } = portfolioContent;
  const { evalai, secondaryCaseStudies, otherProjectsIndex, experience } = softwareDeveloper;
  const [projectFilter, setProjectFilter] = useState('All');
  const [avatarOffset, setAvatarOffset] = useState({ x: 0, y: 0 });

  const heroMx = useMotionValue(0);
  const heroMy = useMotionValue(0);
  const spotX = useMotionValue(-500);
  const spotY = useMotionValue(-500);
  const parallaxX = useSpring(heroMx, { stiffness: 120, damping: 24 });
  const parallaxY = useSpring(heroMy, { stiffness: 120, damping: 24 });
  const smoothSpotX = useSpring(spotX, { stiffness: 180, damping: 28 });
  const smoothSpotY = useSpring(spotY, { stiffness: 180, damping: 28 });

  useEffect(() => {
    document.title = 'Ritik Tiwari — Software Developer';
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

  const handleAvatarMove = (e) => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    // Move opposite to cursor direction, max ~25px
    setAvatarOffset({
      x: Math.round(-nx * 50),
      y: Math.round(-ny * 50),
    });
  };

  const handleAvatarLeave = () => {
    setAvatarOffset({ x: 0, y: 0 });
  };

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return otherProjectsIndex;
    if (projectFilter === 'AI & APIs') {
      return otherProjectsIndex.filter((p) =>
        p.technologies.some((t) => t.includes('API') || t.includes('EmailJS'))
      );
    }
    return otherProjectsIndex.filter(
      (p) => !p.technologies.some((t) => t.includes('API') || t.includes('EmailJS'))
    );
  }, [projectFilter, otherProjectsIndex]);

  return (
    <main id="main-content" className="site-container editorial-page">
      {/* HERO */}
      <section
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
          SYSTEMS
        </motion.div>

        <div className="col-main" style={{ position: 'relative', zIndex: 1 }}>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="editorial-kicker"
          >
            Software Developer · Full Stack &amp; AI
          </motion.p>

          <SplitHeadline
            text={softwareDeveloper.heroHeadline}
            className="editorial-h1"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.32 }}
            className="editorial-lead"
          >
            {softwareDeveloper.aboutBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.42 }}
            className="editorial-actions"
          >
            <Magnetic>
              <a
                href={resumes.softwareDeveloper}
                download="Ritik_Tiwari_Software_Developer_Resume.pdf"
                className="editorial-btn editorial-btn-primary"
              >
                Download Resume (PDF)
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="editorial-btn">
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
              <dt>Availability</dt>
              <dd>{person.availability}</dd>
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
            <a href="#featured-evalai" className="editorial-quick-link">
              01. EvalAI Case Study →
            </a>
            <a href="#selected-work" className="editorial-quick-link">
              02. NSFurnitures &amp; Java IDE →
            </a>
            <a href="#experience" className="editorial-quick-link">
              03. Experience &amp; Education →
            </a>
            <a href="#about" className="editorial-quick-link">
              04. About →
            </a>
            <a href="#contact" className="editorial-quick-link">
              05. Contact →
            </a>
          </nav>
        </motion.aside>
      </section>

      <Marquee
        items={[
          'React.js',
          'Node.js',
          'Express.js',
          'MongoDB',
          'MySQL',
          'Google Cloud Vision OCR',
          'Gemini AI',
          'Java',
          'Python',
          'REST APIs',
          'JWT',
          'ExcelJS',
        ]}
      />

      {/* FEATURED CASE STUDY: EVALAI */}
      <section id="featured-evalai" className="editorial-section">
        <Reveal className="editorial-grid">
          <div className="col-main">
            <ProjectShowcase
              indexLabel="01"
              kicker="Featured Case Study"
              title={evalai.title}
              subtitle={evalai.tagline}
              domain="home.evalai.dev"
              screenshot={evalai.screenshot}
              screenshotAlt="EvalAI platform dashboard screenshot"
              screenshotHref="/work/evalai"
              isInternalHref
              pipelineSteps={PIPELINE_STEPS}
              description={`${evalai.problem} ${evalai.decision} ${evalai.result}`}
              technologies={evalai.technologies}
              actions={[
                { label: 'Read full case study →', to: '/work/evalai', primary: true },
                { label: 'Live Demo', href: evalai.liveUrl },
                { label: 'GitHub', href: evalai.githubUrl },
              ]}
            />
          </div>

          <aside className="col-meta editorial-meta-block">
            <dl className="editorial-dl">
              <div>
                <dt>Context</dt>
                <dd>{evalai.teamNote}</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>{evalai.technologies.join(', ')}</dd>
              </div>
            </dl>
          </aside>
        </Reveal>
      </section>

      <AnimatedDivider className="animated-divider" />

      {/* SELECTED PROJECTS: NSFURNITURES & JAVA CODE EDITOR */}
      <section id="selected-work" className="editorial-section">
        <Reveal className="editorial-grid">
          <div className="col-main">
            <p className="editorial-kicker">Selected Projects</p>
            <h2 className="editorial-h2">NSFurnitures &amp; Desktop Systems</h2>

            <div className="editorial-stack">
              {secondaryCaseStudies.map((study, idx) => (
                <ProjectShowcase
                  key={study.id}
                  indexLabel={`0${idx + 2}`}
                  kicker={study.projectType}
                  title={study.title}
                  subtitle={study.role}
                  domain={study.domain}
                  screenshot={study.screenshot}
                  screenshotAlt={`${study.title} live website screenshot`}
                  screenshotHref={study.liveUrl || undefined}
                  description={study.problem}
                  technologies={study.technologies}
                  actions={[
                    ...(study.liveUrl
                      ? [{ label: `Visit ${study.domain || 'Live Project'} →`, href: study.liveUrl, primary: true }]
                      : []),
                    ...(study.githubUrl
                      ? [{ label: 'GitHub Repository →', href: study.githubUrl, primary: !study.liveUrl }]
                      : []),
                  ]}
                />
              ))}
            </div>
          </div>

          <aside className="col-meta editorial-meta-block">
            <p className="editorial-muted">
              NSFurnitures (nsfurnitures.in) includes a live production preview. ABES Java Code Editor screenshot is omitted until a real asset is provided (TODO).
            </p>
          </aside>
        </Reveal>
      </section>

      <AnimatedDivider className="animated-divider" />

      {/* TEXT-BASED INDEX OF OTHER WORK */}
      <section className="editorial-section">
        <Reveal className="editorial-grid">
          <div className="col-main">
            <p className="editorial-kicker">Project Index</p>
            <h2 className="editorial-h2">Other Projects ({otherProjectsIndex.length})</h2>

            <div className="editorial-filter-bar" role="group" aria-label="Filter projects">
              {['All', 'AI & APIs', 'Web & UI'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={projectFilter === tab}
                  onClick={() => setProjectFilter(tab)}
                  className="editorial-filter-btn"
                >
                  {tab}
                </button>
              ))}
            </div>

            <ul className="editorial-index-list">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((item, idx) => (
                  <motion.li
                    key={item.title}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, delay: idx * 0.03 }}
                    className="editorial-index-item"
                  >
                    <div className="editorial-index-top">
                      <strong>{item.title}</strong>
                      <span className="editorial-muted">{item.type}</span>
                    </div>
                    <p>{item.description}</p>
                    <div className="editorial-index-foot">
                      <span className="editorial-muted">{item.technologies.join(' · ')}</span>
                      <span className="editorial-inline-links">
                        {item.liveUrl && (
                          <a href={item.liveUrl} target="_blank" rel="noreferrer">
                            Live →
                          </a>
                        )}
                        {item.githubUrl && (
                          <a href={item.githubUrl} target="_blank" rel="noreferrer">
                            GitHub →
                          </a>
                        )}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </Reveal>
      </section>

      <AnimatedDivider className="animated-divider" />

      {/* EXPERIENCE & EDUCATION */}
      <section id="experience" className="editorial-section">
        <Reveal className="editorial-grid">
          <div className="col-main">
            <p className="editorial-kicker">Background</p>
            <h2 className="editorial-h2">Experience &amp; Education</h2>

            <div className="editorial-stack">
              {experience.map((exp) => (
                <article key={exp.role + exp.organization} className="editorial-entry">
                  <div className="editorial-entry-head">
                    <h3 className="editorial-h3">{exp.role}</h3>
                    <span className="editorial-muted">{exp.period}</span>
                  </div>
                  <p className="editorial-muted" style={{ margin: 0 }}>
                    {exp.organization}
                  </p>
                  <ul className="editorial-bullets">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <aside className="col-meta editorial-meta-block">
            <h3 className="editorial-h3">Education</h3>
            <ul className="editorial-meta-list">
              {person.education.map((edu) => (
                <li key={edu.degree}>
                  <strong>{edu.degree}</strong>
                  <div className="editorial-muted">
                    {edu.institution} ({edu.period})
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="editorial-h3" style={{ marginTop: 'var(--space-24)' }}>
              Certifications
            </h3>
            <ul className="editorial-meta-list">
              {person.certifications.map((cert) => (
                <li key={cert.name}>{cert.name}</li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </section>

      <AnimatedDivider className="animated-divider" />

      {/* ABOUT WITH ONE REAL RECTANGULAR PHOTOGRAPH */}
      <section id="about" className="editorial-section">
        <Reveal className="editorial-grid">
          <div className="col-main">
            <p className="editorial-kicker">About</p>
            <h2 className="editorial-h2">{person.name}</h2>
            <p>{softwareDeveloper.aboutBio}</p>
            <p className="editorial-muted">
              Also practicing Linux administration, Docker, Jenkins, and AWS EC2 — view the{' '}
              <Link to="/devops">DevOps portfolio →</Link>
            </p>
          </div>

          <aside className="col-meta editorial-meta-block">
            <figure className="editorial-portrait-wrap">
              <div
                className="avatar-box"
                onMouseMove={handleAvatarMove}
                onMouseLeave={handleAvatarLeave}
              >
                <img
                  src={person.portraitUrl}
                  alt="Ritik Tiwari"
                  className="avatar-box-img"
                  style={{
                    transform: `translate3d(${avatarOffset.x}px, ${avatarOffset.y}px, 0)`,
                  }}
                />
              </div>
              <figcaption className="editorial-caption">
                {person.name}, {person.shortLocation}
              </figcaption>
            </figure>
          </aside>
        </Reveal>
      </section>

      <AnimatedDivider className="animated-divider" />

      {/* SHARED CONTACT SECTION */}
      <ContactSection
        id="contact"
        kicker="Contact"
        heading="Get in touch"
        formName="contact-software"
        person={person}
      />
    </main>
  );
}
