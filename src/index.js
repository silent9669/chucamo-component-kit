import React, { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const cx = (...parts) => parts.filter(Boolean).join(' ');

export const Button = forwardRef(function Button({ as: Tag = 'button', variant = 'primary', size, icon, count, loading = false, className, children, type, disabled, ...props }, ref) {
  const iconOnly = !children && icon;
  return <Tag ref={ref} type={Tag === 'button' ? type || 'button' : undefined} disabled={Tag === 'button' ? disabled || loading : undefined} aria-busy={loading || undefined}
    className={cx('ck-btn', `ck-btn--${variant}`, size && `ck-btn--${size}`, iconOnly && 'ck-btn--icon', className)} {...props}>
    {loading ? <span className="ck-spinner" aria-hidden="true" /> : icon}
    {children}
    {count != null && count !== 0 && <span className="ck-btn__count">{count}</span>}
  </Tag>;
});

export function IconButton({ label, icon, variant = 'ghost', size = 'sm', ...props }) {
  return <Button variant={variant} size={size} icon={icon} aria-label={label} title={label} {...props} />;
}

export function Card({ as: Tag = 'div', interactive = false, pad = true, className, children, ...props }) {
  return <Tag className={cx('ck-card', pad && 'ck-card--pad', interactive && 'ck-card--interactive', className)} {...props}>{children}</Tag>;
}

// Segmented control with a sliding thumb. options: [{ value, label, icon }]; renders radios, or links when `href` is set.
export function Segmented({ options, value, onChange, label, className, renderLink }) {
  const ref = useRef(null);
  const [thumb, setThumb] = useState(null);
  useLayoutEffect(() => {
    const active = ref.current?.querySelector('[data-active="true"]');
    if (active) setThumb({ left: active.offsetLeft, width: active.offsetWidth });
  }, [value, options]);
  useEffect(() => {
    const onResize = () => { const active = ref.current?.querySelector('[data-active="true"]'); if (active) setThumb({ left: active.offsetLeft, width: active.offsetWidth }); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return <div ref={ref} role={renderLink ? 'navigation' : 'radiogroup'} aria-label={label} className={cx('ck-seg', className)}>
    {thumb && <span className="ck-seg__thumb" style={{ left: thumb.left, width: thumb.width }} aria-hidden="true" />}
    {options.map(option => {
      const active = option.value === value;
      const content = <>{option.icon}{option.label}</>;
      if (renderLink) return React.cloneElement(renderLink(option, content), { key: option.value, 'data-active': active, 'aria-current': active ? 'page' : undefined });
      return <button key={option.value} type="button" role="radio" aria-checked={active} data-active={active} onClick={() => onChange?.(option.value)}>{content}</button>;
    })}
  </div>;
}

export function Field({ label, htmlFor, hint, children }) {
  return <div className="ck-field">{label && <label className="ck-label" htmlFor={htmlFor}>{label}</label>}{children}{hint && <span className="ck-card__sub">{hint}</span>}</div>;
}
export const Input = forwardRef(function Input({ className, ...props }, ref) { return <input ref={ref} className={cx('ck-input', className)} {...props} />; });
export const Textarea = forwardRef(function Textarea({ className, ...props }, ref) { return <textarea ref={ref} className={cx('ck-input', className)} {...props} />; });
export const Select = forwardRef(function Select({ className, children, ...props }, ref) { return <select ref={ref} className={cx('ck-input', className)} {...props}>{children}</select>; });

export function Badge({ tone, className, children, ...props }) {
  return <span className={cx('ck-badge', tone && `ck-badge--${tone}`, className)} {...props}>{children}</span>;
}

export function Stat({ label, value, hint, icon, accent = false, className }) {
  return <div className={cx('ck-stat', accent && 'ck-stat--accent', className)}>
    <span className="ck-stat__label">{icon}{label}</span>
    <strong className="ck-stat__value">{value}</strong>
    {hint && <span className="ck-stat__hint">{hint}</span>}
  </div>;
}

export function Progress({ value = 0, max = 100, label }) {
  const percent = max ? Math.max(0, Math.min(100, value / max * 100)) : 0;
  return <div className="ck-progress" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}><i style={{ width: `${percent}%` }} /></div>;
}
export function Ring({ value = 0, size = 56, children, label }) {
  return <div className="ck-ring" role="img" aria-label={label || `${Math.round(value)}%`} style={{ '--value': Math.max(0, Math.min(100, value)), '--size': `${size}px` }}><span>{children ?? `${Math.round(value)}%`}</span></div>;
}

export function EmptyState({ icon, title, children, action }) {
  return <div className="ck-empty">{icon && <span className="ck-empty__icon" aria-hidden="true">{icon}</span>}<h3>{title}</h3>{children && <p>{children}</p>}{action}</div>;
}
export function Skeleton({ height = 16, width = '100%', className }) {
  return <div className={cx('ck-skeleton', className)} style={{ height, width }} aria-hidden="true" />;
}

export function PageHeader({ title, subtitle, back, actions, children }) {
  return <header className="ck-header">
    {back}
    <div className="ck-header__titles"><h1>{title}</h1>{subtitle && <p className="ck-header__sub">{subtitle}</p>}</div>
    {actions && <div className="ck-header__actions">{actions}</div>}
    {children}
  </header>;
}

// Side panel on desktop, bottom sheet on phones. Escape and the backdrop close it.
export function SlideOver({ open, title, onClose, footer, children, label }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    ref.current?.focus();
    const onKey = event => { if (event.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); previous?.focus?.(); };
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(<>
    <div className="ck-panel-backdrop" onClick={onClose} aria-hidden="true" />
    <aside ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label || (typeof title === 'string' ? title : undefined)} className="ck ck-panel">
      <div className="ck-panel__head"><h2>{title}</h2><IconButton label="Close" onClick={onClose} icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>} /></div>
      <div className="ck-panel__body">{children}</div>
      {footer && <div className="ck-panel__foot">{footer}</div>}
    </aside>
  </>, document.body);
}

const COLORS = ['#2563eb', '#60a5fa', '#f59e0b', '#10b981', '#f43f5e', '#a855f7'];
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
