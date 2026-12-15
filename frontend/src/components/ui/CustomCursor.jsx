import React, { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], select, label[for], input[type="button"], input[type="submit"], input[type="checkbox"], input[type="radio"], .cursor-pointer';

const TEXT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"]';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncEnabled = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.documentElement.classList.toggle('tl-custom-cursor', active);
    };

    syncEnabled();
    finePointer.addEventListener('change', syncEnabled);
    reducedMotion.addEventListener('change', syncEnabled);

    return () => {
      finePointer.removeEventListener('change', syncEnabled);
      reducedMotion.removeEventListener('change', syncEnabled);
      document.documentElement.classList.remove('tl-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isPressed = false;
    let mode = 'default';
    let rafId = 0;

    const applyVisualState = () => {
      const hidden = !isVisible || mode === 'text';
      dot.style.opacity = hidden ? '0' : '1';
      ring.style.opacity = hidden ? '0' : '1';

      ring.dataset.mode = mode;
      ring.dataset.pressed = isPressed ? 'true' : 'false';
      dot.dataset.pressed = isPressed ? 'true' : 'false';
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.38;
      ringY += (mouseY - ringY) * 0.38;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      rafId = window.requestAnimationFrame(tick);
    };

    const handleMouseMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!isVisible) {
        ringX = mouseX;
        ringY = mouseY;
        isVisible = true;
      }

      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(TEXT_SELECTOR)) {
        mode = 'text';
      } else if (target?.closest(INTERACTIVE_SELECTOR)) {
        mode = 'pointer';
      } else {
        mode = 'default';
      }

      applyVisualState();
    };

    const handleMouseDown = () => {
      isPressed = true;
      applyVisualState();
    };

    const handleMouseUp = () => {
      isPressed = false;
      applyVisualState();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      applyVisualState();
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      <div ref={ringRef} className="tl-cursor-ring" data-mode="default" data-pressed="false">
        <span className="tl-cursor-handle" />
      </div>
      <div ref={dotRef} className="tl-cursor-dot" data-pressed="false" />
    </div>
  );
}
