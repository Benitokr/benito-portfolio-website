import { useEffect, useRef } from 'react';

export default function CursorAura() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const move = (event) => {
      el.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return <span className="cursor-aura" ref={ref} aria-hidden="true" />;
}
