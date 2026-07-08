import { useEffect, useRef } from 'react';

export default function GraphField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame;
    let width = 0;
    let height = 0;
    let pointer = { x: -999, y: -999 };
    const nodes = Array.from({ length: 52 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0018,
      vy: (Math.random() - 0.5) * 0.0018,
      r: index % 7 === 0 ? 2.8 : 1.7,
    }));

    const resize = () => {
      width = canvas.width = window.innerWidth * window.devicePixelRatio;
      height = canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };

    const move = (event) => {
      pointer = { x: event.clientX * window.devicePixelRatio, y: event.clientY * window.devicePixelRatio };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const gradient = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, Math.max(width, height) * 0.45);
      gradient.addColorStop(0, 'rgba(94, 234, 212, .18)');
      gradient.addColorStop(0.4, 'rgba(125, 92, 255, .08)');
      gradient.addColorStop(1, 'rgba(7, 17, 31, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      nodes.forEach((node) => {
        if (!prefersReduced) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > 1) node.vx *= -1;
          if (node.y < 0 || node.y > 1) node.vy *= -1;
        }
      });

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const ax = a.x * width;
          const ay = a.y * height;
          const bx = b.x * width;
          const by = b.y * height;
          const distance = Math.hypot(ax - bx, ay - by);
          if (distance < 165 * window.devicePixelRatio) {
            ctx.strokeStyle = `rgba(94, 234, 212, ${0.14 - distance / (1650 * window.devicePixelRatio)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      nodes.forEach((node) => {
        const x = node.x * width;
        const y = node.y * height;
        ctx.fillStyle = 'rgba(245, 247, 251, .72)';
        ctx.beginPath();
        ctx.arc(x, y, node.r * window.devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      });

      frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas className="graph-field" ref={ref} aria-hidden="true" />;
}
