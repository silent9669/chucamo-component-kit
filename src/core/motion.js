import React, { useEffect, useRef, useState } from 'react';
import { cx, COLORS, reduced } from './internal.js';

// Short confetti burst from a point (defaults to the screen centre). Skipped when the user prefers reduced motion.
export function burst({ x = window.innerWidth / 2, y = window.innerHeight / 2, count = 36 } = {}) {
  if (typeof window === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.className = 'ck-burst';
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('i');
    const angle = Math.random() * Math.PI * 2, distance = 120 + Math.random() * 220;
    piece.style.cssText = `--x:${x}px;--y:${y}px;--dx:${Math.cos(angle) * distance}px;--dy:${Math.sin(angle) * distance + 140}px;--r:${Math.random() * 720 - 360}deg;--c:${COLORS[i % COLORS.length]}`;
    layer.appendChild(piece);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 1200);
}

// Counts up to `value` when it changes (stats, scores). Shows the final number at once for reduced motion.
export function AnimatedNumber({ value = 0, duration = 700, format = n => Math.round(n).toLocaleString() }) {
  const [shown, setShown] = useState(reduced() ? value : 0);
  const from = useRef(0);
  useEffect(() => {
    if (reduced()) { setShown(value); return undefined; }
    const start = performance.now(); const origin = from.current; let frame;
    const step = now => { const t = Math.min(1, (now - start) / duration); const eased = 1 - (1 - t) ** 3; setShown(origin + (value - origin) * eased); if (t < 1) frame = requestAnimationFrame(step); else from.current = value; };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);
  return <span className="ck-number">{format(shown)}</span>;
}

// Fades and lifts its children in the first time they scroll into view.
export function Reveal({ as: Tag = 'div', delay = 0, className, children, ...props }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (reduced() || typeof IntersectionObserver === 'undefined') { setSeen(true); return undefined; }
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setSeen(true); observer.disconnect(); } }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <Tag ref={ref} className={cx('ck-reveal', seen && 'is-in', className)} style={{ transitionDelay: `${delay}ms` }} {...props}>{children}</Tag>;
}

// ——— Toasts ———
