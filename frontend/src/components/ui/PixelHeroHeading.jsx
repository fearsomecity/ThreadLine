import React, { useRef, useState, useEffect, useCallback } from 'react';

const PIXEL_CHARS = [
  '█', '▓', '▒', '░', '■', '□', '▪', '▫',
  '▖', '▗', '▘', '▙', '▚', '▛', '▜', '▝',
  '0', '1', '/', '<', '>', '_', '#',
];

// Rich, multi-color palette (cyan, emerald, violet, rose, amber, teal)
const MULTI_COLORS = [
  { text: 'text-sky-400', shadow: 'drop-shadow-[0_0_8px_rgba(56,189,248,0.75)]', hex: '#38bdf8' },
  { text: 'text-emerald-400', shadow: 'drop-shadow-[0_0_8px_rgba(52,211,153,0.75)]', hex: '#34d399' },
  { text: 'text-purple-400', shadow: 'drop-shadow-[0_0_8px_rgba(192,132,252,0.75)]', hex: '#c084fc' },
  { text: 'text-rose-400', shadow: 'drop-shadow-[0_0_8px_rgba(251,113,133,0.75)]', hex: '#fb7185' },
  { text: 'text-teal-300', shadow: 'drop-shadow-[0_0_8px_rgba(45,212,191,0.75)]', hex: '#2dd4bf' },
  { text: 'text-amber-300', shadow: 'drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]', hex: '#fbbf24' },
];

export function PixelHeroHeading() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animFrameRef = useRef(null);
  const lastSpawnTimeRef = useRef(0);
  const glowRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const line1 = "Visual System Design for";
  const line2 = "Distributed Systems";

  // Individual character scramble state: `${lineIndex}-${charIndex}` -> { char, colorIdx }
  const [scrambleMap, setScrambleMap] = useState({});
  const timeoutMapRef = useRef(new Map());

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReducedMotion(media.matches);
    syncPreference();
    media.addEventListener('change', syncPreference);
    return () => media.removeEventListener('change', syncPreference);
  }, []);

  // Subtle micro-scramble for an individual character (only 2 iterations)
  const triggerScramble = useCallback((lineIdx, charIdx, originalChar) => {
    if (originalChar === ' ') return;
    const key = `${lineIdx}-${charIdx}`;

    if (timeoutMapRef.current.has(key)) {
      clearTimeout(timeoutMapRef.current.get(key));
    }

    let iterations = 0;
    const maxIterations = 2; // Reduced animation: quick, crisp micro-flicker
    const colorIdx = Math.floor(Math.random() * MULTI_COLORS.length);

    const step = () => {
      if (iterations < maxIterations) {
        const randomPixel = PIXEL_CHARS[Math.floor(Math.random() * PIXEL_CHARS.length)];
        setScrambleMap((prev) => ({
          ...prev,
          [key]: { char: randomPixel, color: MULTI_COLORS[(colorIdx + iterations) % MULTI_COLORS.length] },
        }));
        iterations++;
        const timer = setTimeout(step, 45);
        timeoutMapRef.current.set(key, timer);
      } else {
        setScrambleMap((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
        timeoutMapRef.current.delete(key);
      }
    };

    step();
  }, []);

  // Canvas particle animation loop
  const updateParticles = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const particles = particlesRef.current;
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 1;
      p.alpha = Math.max(0, p.life / p.maxLife);

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      ctx.restore();
    }

    if (particles.length > 0) {
      animFrameRef.current = requestAnimationFrame(updateParticles);
    } else {
      animFrameRef.current = null;
    }
  }, []);

  // Spawn just 1 subtle pixel spark (reduced particle emission)
  const spawnPixels = useCallback((cx, cy) => {
    const now = performance.now();
    // Throttle to max 1 spark every 60ms
    if (now - lastSpawnTimeRef.current < 60) return;
    lastSpawnTimeRef.current = now;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const size = Math.random() > 0.5 ? 2.5 : 3.5;
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.5 + Math.random() * 1.2;
    const life = 18 + Math.floor(Math.random() * 12);
    const colorObj = MULTI_COLORS[Math.floor(Math.random() * MULTI_COLORS.length)];

    particlesRef.current.push({
      x: cx + (Math.random() - 0.5) * 12,
      y: cy + (Math.random() - 0.5) * 12,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.3,
      size,
      color: colorObj.hex,
      life,
      maxLife: life,
      alpha: 0.9,
    });

    if (!animFrameRef.current) {
      animFrameRef.current = requestAnimationFrame(updateParticles);
    }
  }, [updateParticles]);

  // Adjust canvas resolution
  useEffect(() => {
    const resizeCanvas = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      const rect = container.getBoundingClientRect();
      const padding = 48;
      canvas.width = rect.width + padding * 2;
      canvas.height = rect.height + padding * 2;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  const handleMouseMove = (e) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (glowRef.current) {
      glowRef.current.style.left = `${x}px`;
      glowRef.current.style.top = `${y}px`;
      glowRef.current.classList.add('opacity-100');
      glowRef.current.classList.remove('opacity-0');
    }
    if (!reducedMotion) spawnPixels(x + 48, y + 48);
  };

  const handleMouseEnter = () => {
    glowRef.current?.classList.add('opacity-100');
    glowRef.current?.classList.remove('opacity-0');
  };

  const handleMouseLeave = () => {
    glowRef.current?.classList.remove('opacity-100');
    glowRef.current?.classList.add('opacity-0');
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative max-w-4xl mx-auto cursor-default py-2 select-none group"
    >
      {/* Imperatively positioned so pointer movement does not re-render the heading. */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="absolute pointer-events-none transition-opacity duration-300 -z-10 opacity-0"
        style={{
          left: '-1000px',
          top: '-1000px',
          width: '200px',
          height: '200px',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.07) 0%, rgba(168, 85, 247, 0.05) 35%, rgba(52, 211, 153, 0.03) 60%, transparent 75%)',
          filter: 'blur(14px)',
        }}
      />

      {/* Floating Canvas Pixel Particles */}
      {!reducedMotion && <canvas ref={canvasRef} className="absolute -top-12 -left-12 pointer-events-none z-30" />}

      {/* Heading Text */}
      <h1
        className="font-semibold tracking-tight leading-[1.15] w-full"
        style={{ fontSize: 'clamp(1.35rem, 7vw, 3.75rem)' }}
      >
        {/* Line 1 */}
        <span className="inline-block text-white transition-colors whitespace-nowrap">
          {line1.split('').map((char, idx) => {
            const key = `1-${idx}`;
            const scrambleData = scrambleMap[key];
            const displayChar = scrambleData ? scrambleData.char : char;
            const isScrambled = Boolean(scrambleData);

            return (
              <span
                key={idx}
                onMouseEnter={() => triggerScramble(1, idx, char)}
                className={`inline-block transition-colors duration-75 text-center ${
                  isScrambled
                    ? `${scrambleData.color.text} ${scrambleData.color.shadow} font-medium`
                    : 'hover:text-neutral-200'
                }`}
                style={{
                  minWidth: char === ' ' ? '0.35em' : 'auto',
                }}
              >
                {char === ' ' ? '\u00A0' : displayChar}
              </span>
            );
          })}
        </span>

        <br />

        {/* Line 2 (Multi-color Ambient Gradient) */}
        <span className="inline-block transition-colors mt-1 whitespace-nowrap">
          {line2.split('').map((char, idx) => {
            const key = `2-${idx}`;
            const scrambleData = scrambleMap[key];
            const displayChar = scrambleData ? scrambleData.char : char;
            const isScrambled = Boolean(scrambleData);

            return (
              <span
                key={idx}
                onMouseEnter={() => triggerScramble(2, idx, char)}
                className={`inline-block transition-colors duration-75 text-center ${
                  isScrambled
                    ? `${scrambleData.color.text} ${scrambleData.color.shadow} font-medium`
                    : 'bg-gradient-to-r from-teal-200 via-sky-300 to-indigo-300 bg-clip-text text-transparent hover:opacity-95'
                }`}
                style={{
                  minWidth: char === ' ' ? '0.35em' : 'auto',
                }}
              >
                {char === ' ' ? '\u00A0' : displayChar}
              </span>
            );
          })}
        </span>
      </h1>
    </div>
  );
}
