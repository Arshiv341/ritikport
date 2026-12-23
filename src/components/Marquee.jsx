import '../styles/marquee.css';

export function Marquee({ items }) {
  const repeated = [...items, ...items];

  return (
    <div className="marquee-wrap" aria-label="Core technologies">
      <div className="marquee-track">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span>{item}</span>
            <span className="marquee-sep" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
