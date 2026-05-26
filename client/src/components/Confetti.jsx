import { useEffect, useRef } from 'react';

const COLORS = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8'];

const Confetti = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles = [];
    const count = 60;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const size = Math.random() * 8 + 6;
      const left = Math.random() * 100;
      const delay = Math.random() * 0.8;
      const duration = Math.random() * 1.5 + 1.5;
      const rotation = Math.random() * 360;

      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        left: ${left}%;
        top: -10px;
        transform: rotate(${rotation}deg);
        animation: confettiFall ${duration}s ${delay}s ease-in forwards;
        z-index: 60;
      `;

      container.appendChild(particle);
      particles.push(particle);
    }

    const timeout = setTimeout(() => {
      particles.forEach((p) => p.remove());
    }, 4000);

    return () => {
      clearTimeout(timeout);
      particles.forEach((p) => p.remove());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 55 }}
    />
  );
};

export default Confetti;
