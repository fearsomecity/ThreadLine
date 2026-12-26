import React, { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], select, label[for], input[type="button"], input[type="submit"], input[type="checkbox"], input[type="radio"], .cursor-pointer';

const CANVAS_SELECTOR = '.react-flow';
const HAND_TARGET_SELECTOR = `${CANVAS_SELECTOR}, [draggable="true"], .cursor-grab`;
const HANDLE_SELECTOR = '.react-flow__handle';

const TEXT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"]';

const THREAD_SEGMENTS = 9;
const SEGMENT_LENGTH = 5.5;

export function ThreadNeedleCursor() {
  const [enabled, setEnabled] = useState(false);
  const needleRef = useRef(null);
  const pathRef = useRef(null);
  const handRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncEnabled = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.documentElement.classList.toggle('tl-needle-cursor', active);
    };

    syncEnabled();
    finePointer.addEventListener('change', syncEnabled);
    reducedMotion.addEventListener('change', syncEnabled);

    return () => {
      finePointer.removeEventListener('change', syncEnabled);
      reducedMotion.removeEventListener('change', syncEnabled);
      document.documentElement.classList.remove('tl-needle-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const needle = needleRef.current;
    const path = pathRef.current;
    const hand = handRef.current;
    if (!needle || !path || !hand) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let isVisible = false;
    let isPressed = false;
    let mode = 'default';
    let rafId = 0;

    // Eye of the needle offset relative to the tip (1, 1)
    const eyeOffsetX = 16;
    const eyeOffsetY = 16;

    const points = Array.from({ length: THREAD_SEGMENTS }, () => ({
      x: -100,
      y: -100,
    }));

    const applyVisualState = () => {
      const handVisible = isVisible && (mode === 'hand' || mode === 'handle');
      const needleVisible = isVisible && mode !== 'text' && !handVisible;
      needle.style.opacity = needleVisible ? '1' : '0';
      path.style.opacity = needleVisible ? '1' : '0';
      hand.style.opacity = handVisible ? '1' : '0';

      needle.dataset.mode = mode;
      needle.dataset.pressed = isPressed ? 'true' : 'false';
      path.dataset.mode = mode;
      hand.dataset.mode = mode;
      hand.dataset.pressed = isPressed ? 'true' : 'false';
    };

    const buildSmoothPath = () => {
      if (points.length < 2) return '';
      let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
      for (let i = 1; i < points.length - 1; i += 1) {
        const midX = (points[i].x + points[i + 1].x) * 0.5;
        const midY = (points[i].y + points[i + 1].y) * 0.5;
        d += ` Q ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
      }
      const last = points[points.length - 1];
      d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
      return d;
    };

    const tick = () => {
      const anchorX = mouseX + (isPressed ? 14.5 : eyeOffsetX);
      const anchorY = mouseY + (isPressed ? 16.5 : eyeOffsetY);

      points[0].x = anchorX;
      points[0].y = anchorY;

      // Constrain each thread segment to trail naturally with slight gravity drape
      for (let i = 1; i < points.length; i += 1) {
        const prev = points[i - 1];
        const curr = points[i];

        curr.y += 0.55;

        const dx = curr.x - prev.x;
        const dy = curr.y - prev.y;
        const dist = Math.hypot(dx, dy) || 0.001;

        if (dist > SEGMENT_LENGTH) {
          const pull = (dist - SEGMENT_LENGTH) / dist;
          curr.x -= dx * pull * 0.72;
          curr.y -= dy * pull * 0.72;
        }
      }

      needle.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      hand.style.transform = `translate3d(${mouseX - 10}px, ${mouseY - 1}px, 0)`;
      path.setAttribute('d', buildSmoothPath());

      rafId = window.requestAnimationFrame(tick);
    };

    const updateCursor = (clientX, clientY, eventTarget) => {
      mouseX = clientX;
      mouseY = clientY;
      if (!isVisible) {
        for (let i = 0; i < points.length; i += 1) {
          points[i].x = mouseX + eyeOffsetX + i * 3;
          points[i].y = mouseY + eyeOffsetY + i * 3;
        }
        isVisible = true;
      }

      const target = eventTarget instanceof Element ? eventTarget : null;
      if (target?.closest(TEXT_SELECTOR)) {
        mode = 'text';
      } else if (target?.closest(HANDLE_SELECTOR)) {
        mode = 'handle';
      } else if (target?.closest(HAND_TARGET_SELECTOR)) {
        mode = 'hand';
      } else if (target?.closest(INTERACTIVE_SELECTOR)) {
        mode = 'pointer';
      } else {
        mode = 'default';
      }

      applyVisualState();
    };

    const handlePointerMove = (event) => {
      updateCursor(event.clientX, event.clientY, event.target);
    };

    const handleDragMove = (event) => {
      const target = document.elementFromPoint(event.clientX, event.clientY) || event.target;
      updateCursor(event.clientX, event.clientY, target);
    };

    const handlePointerDown = (event) => {
      isPressed = true;
      applyVisualState();
    };

    const handlePointerUp = () => {
      isPressed = false;
      applyVisualState();
    };

    const handleDragStart = () => {
      isPressed = true;
      applyVisualState();
    };

    const handleWindowBlur = () => {
      isVisible = false;
      isPressed = false;
      applyVisualState();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      applyVisualState();
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    window.addEventListener('drag', handleDragMove, { passive: true });
    window.addEventListener('dragover', handleDragMove, { passive: true });
    window.addEventListener('dragstart', handleDragStart);
    window.addEventListener('dragend', handlePointerUp);
    window.addEventListener('drop', handlePointerUp);
    window.addEventListener('blur', handleWindowBlur);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('drag', handleDragMove);
      window.removeEventListener('dragover', handleDragMove);
      window.removeEventListener('dragstart', handleDragStart);
      window.removeEventListener('dragend', handlePointerUp);
      window.removeEventListener('drop', handlePointerUp);
      window.removeEventListener('blur', handleWindowBlur);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Trailing Thread */}
      <svg className="h-full w-full">
        <defs>
          <linearGradient id="tl-thread-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#e11d48" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#991b1b" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path
          ref={pathRef}
          className="tl-thread-path"
          fill="none"
          stroke="url(#tl-thread-grad)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          data-mode="default"
        />
      </svg>

      {/* Sewing Needle (tip at 0,0) */}
      <div ref={needleRef} className="tl-needle-wrap" data-mode="default" data-pressed="false">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="tl-needle-metal" x1="1" y1="1" x2="19" y2="19" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
          </defs>
          {/* Subtle shadow for contrast on light & dark surfaces */}
          <path
            d="M1.2 1.2 L16.2 14.3 C17.6 15.5 18.2 17.1 17.2 18.1 C16.2 19.1 14.6 18.5 13.4 17.1 L1.2 1.2 Z"
            fill="rgba(0,0,0,0.45)"
            transform="translate(0.8, 1)"
          />
          {/* Needle body */}
          <path
            d="M1.2 1.2 L16.2 14.3 C17.6 15.5 18.2 17.1 17.2 18.1 C16.2 19.1 14.6 18.5 13.4 17.1 L1.2 1.2 Z"
            fill="url(#tl-needle-metal)"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="0.6"
          />
          {/* Needle eye cutout */}
          <ellipse
            cx="15.1"
            cy="16.0"
            rx="1.5"
            ry="0.85"
            transform="rotate(42 15.1 16.0)"
            fill="#0d0d0d"
            stroke="#ef4444"
            strokeWidth="0.45"
          />
        </svg>
      </div>
      <div ref={handRef} className="tl-pixel-hand" data-mode="default" data-pressed="false">
        <svg width="36" height="40" viewBox="0 0 36 40" shapeRendering="crispEdges" aria-hidden="true">
          <path
            d="M10 1H16V3H18V6H20V12H22V10H25V12H27V14H29V16H31V18H33V29H31V32H29V35H26V37H14V35H11V33H9V30H7V27H5V24H3V20H1V17H6V20H8V4H9V2H10Z"
            fill="#111318"
            stroke="#111318"
            strokeWidth="1"
            strokeLinejoin="miter"
          />
          <path
            d="M12 3H15V5H17V7H18V15H21V13H23V15H25V17H27V19H29V21H31V29H29V31H27V33H25V35H14V33H12V31H10V29H8V26H6V22H4V19H7V22H10V5H11V3H12Z"
            fill="#f4f4f5"
          />
          <path d="M14 33H25V35H14Z" fill="#ef4444" />
        </svg>
      </div>
    </div>
  );
}
