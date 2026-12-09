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

// Rounded square behind an icon, tinted to match what the icon means:
// amber/yellow trophies and coins, orange streaks, green done, blue review, red targets, violet calendars.
export function IconTile({ icon, tone = 'neutral', size = 'md', className }) {
  return <span className={cx('ck-icon-tile', `ck-icon-tile--${tone}`, size !== 'md' && `ck-icon-tile--${size}`, className)} aria-hidden="true">{icon}</span>;
}

// Segmented control with a sliding thumb. options: [{ value, label, icon, suffix, attrs }]; renders radios, or links with renderLink.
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
      const content = <>{option.icon}{option.label}{option.suffix}</>;
      if (renderLink) return React.cloneElement(renderLink(option, content), { key: option.value, 'data-active': active, 'aria-current': active ? 'page' : undefined });
      return <button key={option.value} type="button" role="radio" aria-checked={active} data-active={active} onClick={() => onChange?.(option.value)} {...option.attrs}>{content}</button>;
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

// Appearance: 'light', 'dark' or 'system'. The choice is stored in localStorage and applied as <html data-theme>.
const THEME_KEY = 'ck-theme';
const darkQuery = () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null);
export function getThemePreference() {
  try { const value = localStorage.getItem(THEME_KEY); return value === 'light' || value === 'dark' ? value : 'system'; } catch { return 'system'; }
}
export function resolveTheme(preference = getThemePreference()) {
  return preference === 'system' ? (darkQuery()?.matches ? 'dark' : 'light') : preference;
}
export function applyTheme(preference = getThemePreference()) {
  try { preference === 'system' ? localStorage.removeItem(THEME_KEY) : localStorage.setItem(THEME_KEY, preference); } catch { /* private mode */ }
  const resolved = resolveTheme(preference);
  document.documentElement.dataset.theme = resolved;
  document.documentElement.style.colorScheme = resolved;
  return resolved;
}
export function useTheme() {
  const [preference, setPreference] = useState(getThemePreference);
  const [resolved, setResolved] = useState(() => resolveTheme(preference));
  useEffect(() => {
    setResolved(applyTheme(preference));
    if (preference !== 'system') return undefined;
    const query = darkQuery();
    const onChange = () => setResolved(applyTheme('system'));
    query?.addEventListener?.('change', onChange);
    return () => query?.removeEventListener?.('change', onChange);
  }, [preference]);
  return { preference, resolved, setPreference };
}

const sun = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
const moon = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>;
const auto = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>;
// Light / Dark / System switch. Pair it with useTheme(): <ThemeSwitch value={preference} onChange={setPreference} />.
export function ThemeSwitch({ value, onChange, compact = false, className }) {
  const options = [['light', 'Light', sun], ['dark', 'Dark', moon], ['system', 'System', auto]].map(([key, label, icon]) =>
    ({ value: key, label: compact ? <span className="ck-sr">{label}</span> : label, icon }));
  return <Segmented label="Appearance" className={cx('ck-theme', className)} value={value} onChange={onChange} options={options} />;
}

// ——— Form controls ———

// Checkbox with a visible label. `indeterminate` shows the dash used by "select all".
export function Checkbox({ checked = false, indeterminate = false, onChange, label, hint, disabled, className, id, ...props }) {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = indeterminate; }, [indeterminate]);
  return <label className={cx('ck-check', disabled && 'is-disabled', className)}>
    <input ref={ref} id={id} type="checkbox" checked={checked} disabled={disabled} onChange={event => onChange?.(event.target.checked, event)} {...props} />
    <span className="ck-check__box" aria-hidden="true" />
    {(label || hint) && <span className="ck-check__text">{label}{hint && <small>{hint}</small>}</span>}
  </label>;
}

// iOS-style on/off switch.
export function Switch({ checked = false, onChange, label, disabled, className, ...props }) {
  return <label className={cx('ck-switch', disabled && 'is-disabled', className)}>
    <input type="checkbox" role="switch" checked={checked} aria-checked={checked} disabled={disabled} onChange={event => onChange?.(event.target.checked, event)} {...props} />
    <span className="ck-switch__track" aria-hidden="true"><span /></span>
    {label && <span className="ck-switch__label">{label}</span>}
  </label>;
}

// Radio buttons as a list or as option cards. options: [{ value, label, hint, disabled }].
export function RadioGroup({ name, value, onChange, options, label, variant = 'list', className }) {
  return <div role="radiogroup" aria-label={label} className={cx('ck-radios', `ck-radios--${variant}`, className)}>
    {options.map(option => <label key={option.value} className={cx('ck-radio', option.value === value && 'is-checked', option.disabled && 'is-disabled')}>
      <input type="radio" name={name} value={option.value} checked={option.value === value} disabled={option.disabled} onChange={() => onChange?.(option.value)} />
      <span className="ck-radio__dot" aria-hidden="true" />
      <span className="ck-radio__text">{option.label}{option.hint && <small>{option.hint}</small>}</span>
    </label>)}
  </div>;
}

// Toggle chip for filters and categories.
export function Chip({ selected = false, onClick, icon, count, children, className, ...props }) {
  return <button type="button" aria-pressed={selected} onClick={onClick} className={cx('ck-chip', className)} {...props}>
    {icon}{children}{count != null && <span className="ck-chip__count">{count}</span>}
  </button>;
}

// ——— Menus and overlays ———

// Dropdown menu: a trigger and a list of actions. items: [{ label, icon, onSelect, danger, disabled } | 'divider'].
export function Menu({ trigger, items, label = 'More actions', align = 'end', className }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = event => { if (!root.current?.contains(event.target)) setOpen(false); };
    const key = event => {
      if (event.key === 'Escape') { setOpen(false); root.current?.querySelector('[aria-haspopup]')?.focus(); }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const list = [...root.current.querySelectorAll('[role="menuitem"]:not([disabled])')];
        const at = list.indexOf(document.activeElement);
        list[(at + (event.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length]?.focus();
      }
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', key);
    requestAnimationFrame(() => root.current?.querySelector('[role="menuitem"]:not([disabled])')?.focus());
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', key); };
  }, [open]);
  return <div ref={root} className={cx('ck-menu', className)}>
    {React.cloneElement(trigger, { 'aria-haspopup': 'menu', 'aria-expanded': open, onClick: () => setOpen(!open) })}
    {open && <div role="menu" aria-label={label} className={cx('ck-menu__list', `ck-menu__list--${align}`)}>
      {items.map((item, index) => item === 'divider' ? <hr key={index} className="ck-menu__divider" />
        : <button key={item.label} type="button" role="menuitem" disabled={item.disabled} className={cx('ck-menu__item', item.danger && 'is-danger')}
          onClick={() => { setOpen(false); item.onSelect?.(); }}>{item.icon}{item.label}</button>)}
    </div>}
  </div>;
}

// Short label shown on hover and keyboard focus.
export function Tooltip({ label, children, side = 'top' }) {
  return <span className={cx('ck-tooltip', `ck-tooltip--${side}`)} data-tip={label}>{children}</span>;
}

// Centred dialog for confirmations and short forms. Escape and the backdrop close it.
export function Dialog({ open, title, onClose, footer, children, tone }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    const onKey = event => event.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', onKey);
    requestAnimationFrame(() => ref.current?.querySelector('button, input, select, textarea, [tabindex]')?.focus());
    return () => { document.removeEventListener('keydown', onKey); previous?.focus?.(); };
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(<div className="ck ck-dialog-root">
    <div className="ck-dialog__backdrop" onClick={onClose} />
    <section ref={ref} role={tone === 'danger' ? 'alertdialog' : 'dialog'} aria-modal="true" aria-labelledby="ck-dialog-title" className="ck-dialog">
      <h2 id="ck-dialog-title">{title}</h2>
      <div className="ck-dialog__body">{children}</div>
      {footer && <footer className="ck-dialog__footer">{footer}</footer>}
    </section>
  </div>, document.body);
}

// ——— Feedback ———

export function Alert({ tone = 'info', title, icon, children, action, className }) {
  return <div role={tone === 'danger' ? 'alert' : 'status'} className={cx('ck-alert', `ck-alert--${tone}`, className)}>
    {icon && <span className="ck-alert__icon" aria-hidden="true">{icon}</span>}
    <div className="ck-alert__text">{title && <b>{title}</b>}{children}</div>
    {action}
  </div>;
}

export function Spinner({ size = 18, label = 'Loading' }) {
  return <span className="ck-spinner ck-spinner--standalone" style={{ width: size, height: size }} role="status" aria-label={label} />;
}

// ——— Navigation ———

// "‹ Back to …" link for sub pages. Pass `as` (e.g. react-router Link) and its props.
export function BackLink({ as: Tag = 'a', children = 'Back', icon, className, ...props }) {
  return <Tag className={cx('ck-back', className)} {...props}>
    {icon || <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>}
    <span>{children}</span>
  </Tag>;
}

// items: [{ label, href?, as?, ...props }]; the last item is the current page.
export function Breadcrumbs({ items, label = 'Breadcrumb' }) {
  return <nav aria-label={label} className="ck-crumbs"><ol>
    {items.map((item, index) => { const last = index === items.length - 1; const { label: text, as: Tag = 'a', ...props } = item;
      return <li key={index}>{last ? <span aria-current="page">{text}</span> : <Tag {...props}>{text}</Tag>}</li>; })}
  </ol></nav>;
}

export function Pagination({ page, pages, onChange, label = 'Pages' }) {
  if (pages <= 1) return null;
  const list = [...new Set([1, page - 1, page, page + 1, pages].filter(n => n >= 1 && n <= pages))].sort((a, b) => a - b);
  return <nav aria-label={label} className="ck-pages">
    <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page">‹</button>
    {list.map((n, i) => <React.Fragment key={n}>{i > 0 && n - list[i - 1] > 1 && <span aria-hidden="true">…</span>}
      <button type="button" aria-current={n === page ? 'page' : undefined} onClick={() => onChange(n)}>{n}</button></React.Fragment>)}
    <button type="button" disabled={page >= pages} onClick={() => onChange(page + 1)} aria-label="Next page">›</button>
  </nav>;
}

// ——— Display ———

export function Avatar({ name = '', src, size = 32, className }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0].toUpperCase()).join('');
  return <span className={cx('ck-avatar', className)} style={{ width: size, height: size, fontSize: size * 0.4 }} aria-label={name || undefined} role={name ? 'img' : undefined}>
    {src ? <img src={src} alt="" /> : initials}
  </span>;
}

export function Kbd({ children }) { return <kbd className="ck-kbd">{children}</kbd>; }

export function Divider({ label }) {
  return label ? <div className="ck-divider ck-divider--label" role="separator"><span>{label}</span></div> : <hr className="ck-divider" />;
}

// Plain data table with the kit's header and row styling. columns: [{ key, label, align, render }].
export function Table({ columns, rows, rowKey = row => row.id, empty = 'Nothing here yet.', caption }) {
  return <div className="ck-table-wrap"><table className="ck-table">
    {caption && <caption>{caption}</caption>}
    <thead><tr>{columns.map(column => <th key={column.key} scope="col" style={{ textAlign: column.align }}>{column.label}</th>)}</tr></thead>
    <tbody>{rows.length ? rows.map((row, index) => <tr key={rowKey(row, index)}>{columns.map(column =>
      <td key={column.key} style={{ textAlign: column.align }}>{column.render ? column.render(row, index) : row[column.key]}</td>)}</tr>)
      : <tr><td colSpan={columns.length} className="ck-table__empty">{empty}</td></tr>}</tbody>
  </table></div>;
}

// ——— Loading ———

// Full-page loader. Pass the mascot loader (chucamo.org uses /mascot-loader.svg); it fades in after a beat so fast loads never flash it.
export function PageLoader({ src, label = 'Loading', size = 154, fullScreen = false }) {
  return <div className={cx('ck-page-loader', fullScreen && 'ck-page-loader--full')} role="status">
    {src ? <img src={src} width={size} height={Math.round(size * 1.11)} alt="" /> : <span className="ck-spinner ck-spinner--standalone" style={{ width: 40, height: 40 }} />}
    <span className="ck-sr">{label}</span>
  </div>;
}

export function LoadingDots({ label = 'Loading' }) {
  return <span className="ck-dots" role="status" aria-label={label}><i /><i /><i /></span>;
}

// Bar for work with no known length (uploads, translating a list).
export function IndeterminateBar({ label = 'Loading' }) {
  return <div className="ck-indeterminate" role="progressbar" aria-label={label}><i /></div>;
}

export function SkeletonText({ lines = 3 }) {
  return <div className="ck-skeleton-text" aria-hidden="true">{Array.from({ length: lines }, (_, i) => <div key={i} className="ck-skeleton" style={{ height: 12, width: i === lines - 1 ? '62%' : '100%' }} />)}</div>;
}

export function SkeletonCard() {
  return <div className="ck-card ck-card--pad ck-skeleton-card" aria-hidden="true">
    <div className="ck-skeleton" style={{ width: 36, height: 36, borderRadius: 10 }} />
    <div style={{ flex: 1, display: 'grid', gap: 8 }}><div className="ck-skeleton" style={{ height: 14, width: '55%' }} /><div className="ck-skeleton" style={{ height: 12, width: '85%' }} /></div>
  </div>;
}

// ——— Motion ———

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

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

const toastListeners = new Set();
let toastId = 0;
// toast('Saved') or toast({ title, tone: 'success' | 'danger' | 'info', action }) from anywhere; render <Toaster /> once.
export function toast(input) {
  const item = typeof input === 'string' ? { title: input } : input;
  const next = { id: ++toastId, tone: 'info', duration: 4000, ...item };
  toastListeners.forEach(listener => listener(next));
  return next.id;
}

export function Toaster() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const add = item => { setItems(list => [...list.slice(-2), item]); setTimeout(() => setItems(list => list.filter(other => other.id !== item.id)), item.duration); };
    toastListeners.add(add);
    return () => toastListeners.delete(add);
  }, []);
  return <div className="ck ck-toaster" aria-live="polite">
    {items.map(item => <div key={item.id} className={cx('ck-toast', `ck-toast--${item.tone}`)} role="status">
      <span className="ck-toast__dot" aria-hidden="true" /><span className="ck-toast__text">{item.title}</span>{item.action}
    </div>)}
  </div>;
}

// ——— Disclosure and steps ———

// Collapsible sections. items: [{ id, title, content }].
export function Accordion({ items, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen ?? null);
  return <div className="ck-accordion">
    {items.map(item => { const isOpen = open === item.id; return <section key={item.id} className={cx('ck-accordion__item', isOpen && 'is-open')}>
      <h3><button type="button" aria-expanded={isOpen} aria-controls={`ck-acc-${item.id}`} onClick={() => setOpen(isOpen ? null : item.id)}>
        <span>{item.title}</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button></h3>
      <div id={`ck-acc-${item.id}`} className="ck-accordion__panel" hidden={!isOpen}><div>{item.content}</div></div>
    </section>; })}
  </div>;
}

// Progress through a short flow. steps: ['Choose sets', 'Pick a mode', 'Practise'].
export function Steps({ steps, current = 0, label = 'Progress' }) {
  return <ol className="ck-steps" aria-label={label}>
    {steps.map((step, index) => <li key={step} className={cx(index < current && 'is-done', index === current && 'is-current')} aria-current={index === current ? 'step' : undefined}>
      <span className="ck-steps__dot">{index < current ? '✓' : index + 1}</span><span className="ck-steps__label">{step}</span>
    </li>)}
  </ol>;
}

// 1–5 star rating; read-only when onChange is missing.
export function Rating({ value = 0, onChange, label = 'Rating', max = 5 }) {
  return <div className="ck-rating" role={onChange ? 'radiogroup' : 'img'} aria-label={onChange ? label : `${label}: ${value} of ${max}`}>
    {Array.from({ length: max }, (_, i) => { const n = i + 1; const star = <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m12 2.8 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L3 9.4l6.2-.9z" /></svg>;
      return onChange ? <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={`${n} of ${max}`} className={cx(n <= value && 'is-on')} onClick={() => onChange(n)}>{star}</button>
        : <span key={n} className={cx(n <= value && 'is-on')}>{star}</span>; })}
  </div>;
}
