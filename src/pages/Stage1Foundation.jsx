import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { portfolioContent } from '../data/portfolioContent';

export default function Stage1Foundation({ mode }) {
  useEffect(() => {
    if (mode === 'devops') {
      document.title = 'Ritik Tiwari — DevOps Engineer';
    } else if (mode === 'evalai') {
      document.title = 'EvalAI Case Study — Ritik Tiwari';
    } else {
      document.title = 'Ritik Tiwari — Software Developer';
    }
  }, [mode]);

  if (mode === 'devops') {
    return (
      <main id="main-content" className="site-container" style={{ paddingTop: 'var(--space-64)', paddingBottom: 'var(--space-96)' }}>
        <div className="editorial-grid">
          <section className="col-main" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
            <p style={{ margin: 0, color: 'var(--devops-accent)', fontSize: '14px' }}>
              Stage 1 Foundation — /devops
            </p>
            <h1 style={{ fontSize: '24px', lineHeight: '32px' }}>whoami</h1>
            <p style={{ margin: 0, color: 'var(--devops-text-secondary)' }}>
              {portfolioContent.person.name} — {portfolioContent.person.education[0].degree},{' '}
              {portfolioContent.person.education[0].institution} ({portfolioContent.person.education[0].period}).
            </p>
            <div style={{ border: '1px solid var(--devops-border)', borderRadius: 'var(--radius)', padding: 'var(--space-24)' }}>
              <p style={{ margin: 0, color: 'var(--devops-text)' }}>
                DevOps sysadmin documentation layout (Stage 3 will populate whoami, cat incidents/, systemctl status evalai, cat toolbox, git log --oneline, and contact).
              </p>
            </div>
          </section>

          <aside className="col-meta" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
            <p style={{ margin: 0, color: 'var(--devops-text-secondary)', fontSize: '14px' }}>
              Last verified: {portfolioContent.devops.lastVerified}
            </p>
            <a
              href={portfolioContent.resumes.devops}
              download="Ritik_Tiwari_DevOps_Resume.pdf"
              style={{ color: 'var(--devops-accent)', minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}
            >
              Download DevOps Resume (PDF)
            </a>
          </aside>
        </div>
      </main>
    );
  }

  if (mode === 'evalai') {
    return (
      <main id="main-content" className="site-container" style={{ paddingTop: 'var(--space-64)', paddingBottom: 'var(--space-96)' }}>
        <div className="editorial-grid">
          <section className="col-main" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
            <p style={{ margin: 0, color: 'var(--sw-accent)', fontSize: '14px' }}>
              Planned Route — /work/evalai (Stage 4)
            </p>
            <h1 style={{ fontSize: '36px', lineHeight: '1.2' }}>{portfolioContent.softwareDeveloper.evalai.title}</h1>
            <p style={{ margin: 0, color: 'var(--sw-text-secondary)' }}>
              {portfolioContent.softwareDeveloper.evalai.tagline}
            </p>
            <Link
              to="/"
              style={{ color: 'var(--sw-accent)', minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}
            >
              ← Back to Software Developer
            </Link>
          </section>
          <aside className="col-meta">
            <p style={{ margin: 0, color: 'var(--sw-text-secondary)', fontSize: '14px' }}>
              Stack: {portfolioContent.softwareDeveloper.evalai.technologies.join(', ')}
            </p>
          </aside>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="site-container" style={{ paddingTop: 'var(--space-64)', paddingBottom: 'var(--space-96)' }}>
      <div className="editorial-grid">
        <section className="col-main" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
          <p style={{ margin: 0, color: 'var(--sw-accent)', fontSize: '14px' }}>
            Stage 1 Foundation — Software Developer (/)
          </p>
          <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', lineHeight: '1.18' }}>
            {portfolioContent.softwareDeveloper.heroHeadline}
          </h1>
          <p style={{ margin: 0, color: 'var(--sw-text-secondary)' }}>
            {portfolioContent.person.name} — {portfolioContent.person.education[0].degree},{' '}
            {portfolioContent.person.education[0].institution} ({portfolioContent.person.education[0].period}).
          </p>
          <div style={{ border: '1px solid var(--sw-border)', borderRadius: 'var(--radius)', padding: 'var(--space-24)' }}>
            <p style={{ margin: 0 }}>
              1120px asymmetric 12-column editorial grid active (cols 2–7 main, cols 9–12 metadata; 8-col tablet; 4-col mobile). Stage 2 will build the complete Software Developer homepage.
            </p>
          </div>
          <div>
            <Link
              to="/work/evalai"
              style={{ color: 'var(--sw-accent)', minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}
            >
              View planned /work/evalai case study route →
            </Link>
          </div>
        </section>

        <aside className="col-meta" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
          <p style={{ margin: 0, color: 'var(--sw-text-secondary)', fontSize: '14px' }}>
            {portfolioContent.person.location}
          </p>
          <a
            href={`mailto:${portfolioContent.person.email}`}
            style={{ color: 'var(--sw-accent)', minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}
          >
            {portfolioContent.person.email}
          </a>
          <a
            href={portfolioContent.resumes.softwareDeveloper}
            download="Ritik_Tiwari_Software_Developer_Resume.pdf"
            style={{ color: 'var(--sw-accent)', minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}
          >
            Download Software Resume (PDF)
          </a>
        </aside>
      </div>
    </main>
  );
}
