import { useEffect, useRef } from 'react';

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

export default function Starfield() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Generar estrellas
    const stars = [];
    for (let i = 0; i < 120; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      const size = randomBetween(1, 3.5);
      star.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        top: ${randomBetween(0, 100)}%;
        left: ${randomBetween(0, 100)}%;
        --duration: ${randomBetween(2, 6)}s;
        --opacity: ${randomBetween(0.4, 1)};
        animation-delay: ${randomBetween(0, 5)}s;
      `;
      container.appendChild(star);
      stars.push(star);
    }

    // Generar hojas cayendo
    const leaves = [];
    const leafEmojis = ['🍃', '🌿', '🍂', '🌱'];
    for (let i = 0; i < 8; i++) {
      const leaf = document.createElement('div');
      leaf.className = 'leaf';
      leaf.textContent = leafEmojis[Math.floor(Math.random() * leafEmojis.length)];
      leaf.style.cssText = `
        left: ${randomBetween(0, 100)}%;
        --size: ${randomBetween(0.8, 1.6)}rem;
        --duration: ${randomBetween(8, 18)}s;
        animation-delay: ${randomBetween(0, 12)}s;
      `;
      document.body.appendChild(leaf);
      leaves.push(leaf);
    }

    return () => {
      stars.forEach(s => s.remove());
      leaves.forEach(l => l.remove());
    };
  }, []);

  return (
    <div className="starfield" ref={containerRef} />
  );
}