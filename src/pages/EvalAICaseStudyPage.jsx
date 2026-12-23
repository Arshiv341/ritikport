import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { portfolioContent } from '../data/portfolioContent';
import { Reveal } from '../components/Reveal';
import { Magnetic } from '../components/Magnetic';
import {
  AnimatedDivider,
  ClipRevealImage,
  SplitHeadline,
  TiltCard,
} from '../components/MotionPrimitives';

const PIPELINE_STEPS = [
  'PDF Upload',
  'Google Vision OCR',
  'Gemini AI',
  'Async Queue',
  'MongoDB',
  'ExcelJS & Analytics',
];

export default function EvalAICaseStudyPage() {
  const { evalai } = portfolioContent.softwareDeveloper;

  useEffect(() => {
    document.title = 'EvalAI Case Study — Ritik Tiwari';
  }, []);

  return (
    <main id="main-content" className="site-container editorial-page">
      <section className="editorial-section editorial-grid" style={{ borderBottom: 'none' }}>
        <div className="col-main">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="editorial-kicker"
          >
            Case Study
          </motion.p>

          <SplitHeadline text={evalai.title} className="editorial-h1" />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.14 }}
            className="editorial-lead"
          >
            {evalai.tagline}
          </motion.p>

          <div className="editorial-actions">
            <Magnetic>
              <a
                href={evalai.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-btn editorial-btn-primary"
              >
                Live Application
              </a>
            </Magnetic>
            <Magnetic>
              <a href={evalai.githubUrl} target="_blank" rel="noreferrer" className="editorial-btn">
                GitHub
              </a>
            </Magnetic>
            <Magnetic>
              <Link to="/" className="editorial-btn">
                ← Back to Software
              </Link>
            </Magnetic>
          </div>

          <figure className="editorial-figure">
            <TiltCard cursorType="project">
              <div className="editorial-frame">
                <div className="editorial-frame-bar">
                  <span>home.evalai.dev</span>
                  <span>Case Study</span>
                </div>
                <ClipRevealImage
                  src={evalai.screenshot}
                  alt="EvalAI platform dashboard screenshot"
                  className="editorial-img"
                />
              </div>
            </TiltCard>
            <figcaption className="editorial-caption">
              EvalAI interface — {evalai.teamNote}
            </figcaption>
          </figure>

          <div className="pipeline-strip" aria-label="EvalAI architecture pipeline">
            {PIPELINE_STEPS.map((step, i) => (
              <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <span className="pipeline-step">{step}</span>
                {i < PIPELINE_STEPS.length - 1 && (
                  <span className="pipeline-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        <aside className="col-meta editorial-meta-block">
          <dl className="editorial-dl">
            <div>
              <dt>Team Context</dt>
              <dd>{evalai.teamNote} Collaborative engineering effort (not sole individual ownership).</dd>
            </div>
            <div>
              <dt>Technologies</dt>
              <dd>{evalai.technologies.join(', ')}</dd>
            </div>
            <div>
              <dt>Deployment</dt>
              <dd>Render, Vercel / Netlify, Docker, GitHub Actions</dd>
            </div>
          </dl>
        </aside>
      </section>

      <AnimatedDivider className="animated-divider" />

      <section className="editorial-section">
        <Reveal className="editorial-grid">
          <div className="col-main editorial-case-body">
            <div>
              <h2 className="editorial-h2">Problem</h2>
              <p>{evalai.problem}</p>
            </div>

            <div>
              <h2 className="editorial-h2">Technical Decisions &amp; Implementation</h2>
              <p>{evalai.decision}</p>
              <ul className="editorial-bullets">
                <li>PDF upload and image-extraction pipeline feeding Google Cloud Vision OCR.</li>
                <li>LLM-based answer evaluation with Gemini API and structured prompt workflows.</li>
                <li>Asynchronous queue processing to prevent timeouts during bulk PDF evaluation.</li>
                <li>JWT-secured REST APIs built with Node.js, Express, and MongoDB.</li>
                <li>Automated student-wise Excel report generation using ExcelJS.</li>
                <li>Containerized components with Docker and automated CI/CD workflows with GitHub Actions.</li>
              </ul>
            </div>

            <div>
              <h2 className="editorial-h2">Engineering Challenges</h2>
              <ul className="editorial-bullets">
                {evalai.challenges.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="editorial-h2">Verified Results</h2>
              <p>{evalai.result}</p>
            </div>

            <div className="editorial-actions">
              <Magnetic>
                <Link to="/" className="editorial-btn">
                  ← Back to Software Developer
                </Link>
              </Magnetic>
              <Magnetic>
                <Link to="/devops" className="editorial-btn">
                  View DevOps deployment status →
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
