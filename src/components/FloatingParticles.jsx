import { useMemo } from 'react';

const PARTICLE_COUNT = 28;

export function FloatingParticles() {
  const particles = useMemo(() => {
    return Array.from({ length: PARTICLE_COUNT }, (_, idx) => {
      const size = 3 + ((idx * 7) % 5); // 3px - 7px
      const left = ((idx * 37 + 11) % 96) + 2; // 2% - 98%
      const top = 56 + ((idx * 23 + 5) % 40); // lower section: 56% - 96%
      const opacity = (0.18 + ((idx * 13) % 36) / 100).toFixed(2); // 0.18 - 0.54
      const duration = (6 + ((idx * 17) % 7)).toFixed(1); // 6.0s - 12.0s
      const delay = (-((idx * 19) % 10) * 0.6).toFixed(1);
      return { id: idx, size, left, top, opacity, duration, delay };
    });
  }, []);

  return (
    <div className="floating-particles-layer" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="floating-particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
