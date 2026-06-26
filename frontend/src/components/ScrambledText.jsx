import { useEffect, useRef } from 'react';
import './ScrambledText.css';

const ScrambledText = ({
  radius = 100,
  duration = 1.2,
  speed = 0.5,
  scrambleChars = '.:*^%@#+=',
  className = '',
  style = {},
  children
}) => {
  const rootRef = useRef(null);
  
  // Convert children content to a single flat string
  const textStr = typeof children === 'string' ? children : String(children || '');
  const characters = textStr.split('');

  const charsRef = useRef([]);

  useEffect(() => {
    if (!rootRef.current) return;

    const charElements = charsRef.current.filter(Boolean);
    const activeTimelines = new Map(); // Map character indices to animation frame IDs

    const handleMove = e => {
      charElements.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const dist = Math.hypot(dx, dy);

        if (dist < radius) {
          // If already scrambling this character, let it finish the cycle
          if (activeTimelines.has(index)) return;

          const origChar = el.dataset.content;
          const activeDuration = duration * (1 - dist / radius) * 1000; // duration in ms
          const start = performance.now();
          const frameDelay = speed * 150; // ms per swap

          let lastSwap = 0;

          const animate = (now) => {
            const elapsed = now - start;
            if (elapsed >= activeDuration) {
              el.innerHTML = origChar;
              activeTimelines.delete(index);
            } else {
              if (now - lastSwap > frameDelay) {
                const randIndex = Math.floor(Math.random() * scrambleChars.length);
                el.innerHTML = scrambleChars[randIndex];
                lastSwap = now;
              }
              const rafId = requestAnimationFrame(animate);
              activeTimelines.set(index, rafId);
            }
          };

          const rafId = requestAnimationFrame(animate);
          activeTimelines.set(index, rafId);
        }
      });
    };

    const container = rootRef.current;
    container.addEventListener('pointermove', handleMove);

    return () => {
      container.removeEventListener('pointermove', handleMove);
      activeTimelines.forEach((id) => cancelAnimationFrame(id));
    };
  }, [radius, duration, speed, scrambleChars, textStr]);

  return (
    <div ref={rootRef} className={`scrambled-text-block ${className}`} style={style}>
      <p style={{ margin: 0, lineHeight: '1.6' }}>
        {characters.map((char, index) => {
          if (char === ' ' || char === '\n') {
            return <span key={index}>{char === '\n' ? <br /> : ' '}</span>;
          }
          return (
            <span
              key={index}
              ref={el => { charsRef.current[index] = el; }}
              className="scramble-char"
              data-content={char}
              style={{ display: 'inline-block' }}
            >
              {char}
            </span>
          );
        })}
      </p>
    </div>
  );
};

export default ScrambledText;
