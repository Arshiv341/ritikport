import { Link } from 'react-router-dom';
import { Magnetic } from './Magnetic';
import { ClipRevealImage, TiltCard } from './MotionPrimitives';

export function ProjectShowcase({
  indexLabel,
  kicker,
  title,
  subtitle,
  domain,
  screenshot,
  screenshotAlt,
  screenshotHref,
  isInternalHref = false,
  pipelineSteps,
  description,
  bullets,
  technologies,
  actions = [],
}) {
  const frameContent = screenshot ? (
    <div className="editorial-frame">
      <div className="editorial-frame-bar">
        <span>{domain || title}</span>
        <span>{isInternalHref ? 'Case Study →' : 'Live Preview →'}</span>
      </div>
      <ClipRevealImage
        src={screenshot}
        alt={screenshotAlt || `${title} preview`}
        className="editorial-img"
      />
    </div>
  ) : null;

  return (
    <TiltCard cursorType="project">
      <article className="editorial-entry">
        {indexLabel && (
          <div className="editorial-index-num" aria-hidden="true">
            {indexLabel}
          </div>
        )}
        {kicker && <p className="editorial-kicker">{kicker}</p>}
        <div className="editorial-entry-head">
          <h3 className="editorial-h2" style={{ marginBottom: 0 }}>
            {title}
          </h3>
          {subtitle && <span className="editorial-muted">{subtitle}</span>}
        </div>

        {description && (
          <p className="editorial-lead" style={{ marginTop: 'var(--space-12)', marginBottom: 'var(--space-16)' }}>
            {description}
          </p>
        )}

        {frameContent && (
          <figure className="editorial-figure">
            {screenshotHref ? (
              isInternalHref ? (
                <Link to={screenshotHref} style={{ textDecoration: 'none', display: 'block' }}>
                  {frameContent}
                </Link>
              ) : (
                <a
                  href={screenshotHref}
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: 'none', display: 'block' }}
                >
                  {frameContent}
                </a>
              )
            ) : (
              frameContent
            )}
          </figure>
        )}

        {pipelineSteps && pipelineSteps.length > 0 && (
          <div className="pipeline-strip" aria-label={`${title} pipeline`}>
            {pipelineSteps.map((step, i) => (
              <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <span className="pipeline-step">{step}</span>
                {i < pipelineSteps.length - 1 && (
                  <span className="pipeline-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
        )}

        {bullets && bullets.length > 0 && (
          <ul className="editorial-bullets">
            {bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}

        {technologies && technologies.length > 0 && (
          <p className="editorial-tech-line">
            <span className="mono-tag">Stack:</span> {technologies.join(' · ')}
          </p>
        )}

        {actions.length > 0 && (
          <div className="editorial-actions" style={{ marginTop: 'var(--space-16)' }}>
            {actions.map((act) => (
              <Magnetic key={act.label}>
                {act.to ? (
                  <Link
                    to={act.to}
                    className={`editorial-btn ${act.primary ? 'editorial-btn-primary' : ''}`}
                  >
                    {act.label}
                  </Link>
                ) : (
                  <a
                    href={act.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`editorial-btn ${act.primary ? 'editorial-btn-primary' : ''}`}
                  >
                    {act.label}
                  </a>
                )}
              </Magnetic>
            ))}
          </div>
        )}
      </article>
    </TiltCard>
  );
}
