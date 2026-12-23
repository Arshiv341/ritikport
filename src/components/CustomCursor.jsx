import { useEffect, useRef, useState } from 'react';
import '../styles/cursor.css';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // default | pointer | project
  const [visible, setVisible] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let rafId = 0;

    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const target = e.target;
      if (target instanceof Element) {
        if (target.closest('[data-cursor="project"]')) {
          setCursorMode('project');
        } else if (target.closest('a, button, [role="button"], input[type="submit"]')) {
          setCursorMode('pointer');
        } else {
          setCursorMode('default');
        }
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const onEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    const tick = () => {
      // 0.15 smooth water-bubble interpolation
      ring.current.x += (mouse.current.x - ring.current.x) * 0.15;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.2s ease' }} aria-hidden="true">
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${
          cursorMode === 'project'
            ? 'is-project'
            : cursorMode === 'pointer'
            ? 'is-pointer'
            : ''
        }`}
      >
        <span className="custom-cursor-label">View</span>
      </div>
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        style={{ opacity: cursorMode === 'project' ? 0 : 1 }}
      />
    </div>
  );
}
