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
export function Segmented({ options, value, onChange, label, className, renderLink, size }) {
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
  const onKeyDown = event => {
    if (renderLink) return;
    const enabled = options.filter(option => !option.attrs?.disabled);
    const index = enabled.findIndex(option => option.value === value);
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    const next = step ? enabled[(index + step + enabled.length) % enabled.length] : event.key === 'Home' ? enabled[0] : event.key === 'End' ? enabled[enabled.length - 1] : null;
    if (!next) return;
    event.preventDefault();
    onChange?.(next.value);
    requestAnimationFrame(() => ref.current?.querySelector('[data-active="true"]')?.focus());
  };
  return <div ref={ref} role={renderLink ? 'navigation' : 'radiogroup'} aria-label={label} className={cx('ck-seg', size && `ck-seg--${size}`, className)} onKeyDown={onKeyDown}>
    {thumb && <span className="ck-seg__thumb" style={{ left: thumb.left, width: thumb.width }} aria-hidden="true" />}
    {options.map(option => {
      const active = option.value === value;
      const content = <>{option.icon}{option.label}{option.suffix}</>;
      if (renderLink) return React.cloneElement(renderLink(option, content), { key: option.value, 'data-active': active, 'aria-current': active ? 'page' : undefined });
      return <button key={option.value} type="button" role="radio" aria-checked={active} tabIndex={active ? 0 : -1} data-active={active} onClick={() => onChange?.(option.value)} {...option.attrs}>{content}</button>;
    })}
  </div>;
}

export function Field({ label, htmlFor, hint, children }) {
  return <div className="ck-field">{label && <label className="ck-label" htmlFor={htmlFor}>{label}</label>}{children}{hint && <span className="ck-card__sub">{hint}</span>}</div>;
}
export const Input = forwardRef(function Input({ className, ...props }, ref) { return <input ref={ref} className={cx('ck-input', className)} {...props} />; });
export const Textarea = forwardRef(function Textarea({ className, ...props }, ref) { return <textarea ref={ref} className={cx('ck-input', className)} {...props} />; });
export const Select = forwardRef(function Select({ className, size, children, ...props }, ref) { return <select ref={ref} className={cx('ck-input', size && `ck-input--${size}`, className)} {...props}>{children}</select>; });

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

// One layout for every page: Page > PageHeader (back, title, meta, actions) > Toolbar (search, filters, actions) > content.
export function Page({ width = 'default', className, children, ...props }) {
  return <div className={cx('ck-page', `ck-page--${width}`, className)} {...props}>{children}</div>;
}

export function PageHeader({ title, subtitle, meta, back, actions, children }) {
  return <header className="ck-header">
    {back && <div className="ck-header__back">{back}</div>}
    {(title || subtitle || meta) && <div className="ck-header__titles">{title && <h1>{title}</h1>}{subtitle && <p className="ck-header__sub">{subtitle}</p>}{meta && <p className="ck-header__meta">{meta}</p>}</div>}
    {actions && <div className="ck-header__actions">{actions}</div>}
    {children}
  </header>;
}

// Search on the left, filters next to it, actions on the right; stacks on phones.
export function Toolbar({ search, filters, actions, className, children }) {
  return <div className={cx('ck-toolbar', className)} role="toolbar" aria-orientation="horizontal">
    {search && <div className="ck-toolbar__search">{search}</div>}
    {filters && <div className="ck-toolbar__filters">{filters}</div>}
    {children}
    {actions && <div className="ck-toolbar__actions">{actions}</div>}
  </div>;
}

// A titled block inside a page.
export function Section({ title, description, actions, className, children }) {
  return <section className={cx('ck-section', className)}>
    {(title || actions) && <div className="ck-section__head"><div>{title && <h2>{title}</h2>}{description && <p>{description}</p>}</div>{actions && <div className="ck-section__actions">{actions}</div>}</div>}
    {children}
  </section>;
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

// Product: 'sat' or 'ielts'. Applied as <html data-product>, which swaps the accent family (see tokens.css).
// The app decides and stores the choice (per user on the server); the kit only applies and renders it.
export const PRODUCTS = [{ value: 'sat', label: 'SAT' }, { value: 'ielts', label: 'IELTS' }];
export function applyProduct(product = 'sat', root = typeof document !== 'undefined' ? document.documentElement : null) {
  const value = PRODUCTS.some(p => p.value === product) ? product : 'sat';
  if (root) root.dataset.product = value;
  return value;
}
// SAT / IELTS switch. <ProductSwitch value={product} onChange={setProduct} />
export function ProductSwitch({ value = 'sat', onChange, label = 'Product', options = PRODUCTS, className }) {
  return <Segmented label={label} className={cx('ck-product-switch', className)} value={value} onChange={onChange} options={options} />;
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
let dialogCount = 0;
export function Dialog({ open, title, description, onClose, footer, children, tone, size = 'sm', closeLabel = 'Close' }) {
  const ref = useRef(null);
  const [id] = useState(() => `ck-dialog-${++dialogCount}`);
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    const onKey = event => {
      if (event.key === 'Escape') { event.stopPropagation(); onClose?.(); }
      if (event.key !== 'Tab' || !ref.current) return;
      const focusable = [...ref.current.querySelectorAll('button:not([disabled]), input:not([disabled]), select, textarea, [href], [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => (ref.current?.querySelector('[autofocus], .ck-dialog__body input, .ck-dialog__body textarea, .ck-dialog__body select') || ref.current?.querySelector('button, input, [tabindex]'))?.focus());
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = overflow; previous?.focus?.(); };
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(<div className="ck ck-dialog-root">
    <div className="ck-dialog__backdrop" onClick={onClose} />
    <section ref={ref} role={tone === 'danger' ? 'alertdialog' : 'dialog'} aria-modal="true" aria-labelledby={`${id}-title`} aria-describedby={description ? `${id}-desc` : undefined} className={cx('ck-dialog', `ck-dialog--${size}`)}>
      <header className="ck-dialog__head">
        <div><h2 id={`${id}-title`}>{title}</h2>{description && <p id={`${id}-desc`} className="ck-dialog__desc">{description}</p>}</div>
        {size !== 'sm' && onClose && <button type="button" className="ck-dialog__close" aria-label={closeLabel} onClick={onClose}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>}
      </header>
      <div className="ck-dialog__body">{children}</div>
      {footer && <footer className="ck-dialog__footer">{footer}</footer>}
    </section>
  </div>, document.body);
}

// ——— Search, dates, files ———

const searchIcon = <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>;
let comboCount = 0;
// Search input with a clear button; pass `suggestions` to get a keyboard-friendly typeahead list.
export function SearchField({ value, onChange, onSelect, suggestions, placeholder = 'Search', label = 'Search', className, renderSuggestion, ...props }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [id] = useState(() => `ck-search-${++comboCount}`);
  const list = suggestions || [];
  const showList = open && list.length > 0;
  const pick = item => { onSelect?.(item); setOpen(false); setActive(-1); };
  const onKeyDown = event => {
    if (event.key === 'Escape') { if (showList) { event.stopPropagation(); setOpen(false); } else if (value) onChange(''); return; }
    if (!showList) { if (event.key === 'ArrowDown' && list.length) setOpen(true); return; }
    if (event.key === 'ArrowDown') { event.preventDefault(); setActive(index => (index + 1) % list.length); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); setActive(index => (index <= 0 ? list.length : index) - 1); }
    else if (event.key === 'Enter' && active >= 0) { event.preventDefault(); pick(list[active]); }
  };
  return <div className={cx('ck-search', className)}>
    {searchIcon}
    <input type="search" className="ck-input ck-search__input" value={value} placeholder={placeholder} aria-label={label}
      role={suggestions ? 'combobox' : undefined} aria-expanded={suggestions ? showList : undefined} aria-controls={suggestions ? `${id}-list` : undefined}
      aria-activedescendant={showList && active >= 0 ? `${id}-${active}` : undefined} aria-autocomplete={suggestions ? 'list' : undefined}
      onChange={event => { onChange(event.target.value); setOpen(true); setActive(-1); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 120)} onKeyDown={onKeyDown} {...props} />
    {value && <button type="button" className="ck-search__clear" aria-label="Clear search" onMouseDown={event => event.preventDefault()} onClick={() => onChange('')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8l8 8M16 8l-8 8" /></svg></button>}
    {showList && <ul id={`${id}-list`} role="listbox" className="ck-search__list">{list.map((item, index) => <li key={item.id ?? item.value ?? index} id={`${id}-${index}`} role="option" aria-selected={index === active}
      className={cx('ck-search__option', index === active && 'is-active')} onMouseDown={event => event.preventDefault()} onClick={() => pick(item)} onMouseEnter={() => setActive(index)}>
      {renderSuggestion ? renderSuggestion(item) : item.label}</li>)}</ul>}
  </div>;
}

const pad2 = n => String(n).padStart(2, '0');
export const toISODate = date => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
const fromISODate = value => { const [y, m, d] = String(value || '').split('-').map(Number); return y && m && d ? new Date(y, m - 1, d) : null; };
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
// Month grid. `value` and `min`/`max` are YYYY-MM-DD strings; arrow keys move the focused day.
export function Calendar({ value, onChange, min, max, marks = {}, label = 'Calendar', locale, rangeStart, rangeEnd }) {
  const selected = fromISODate(value);
  const [view, setView] = useState(() => { const base = selected || new Date(); return new Date(base.getFullYear(), base.getMonth(), 1); });
  const [focus, setFocus] = useState(() => value || toISODate(new Date()));
  const gridRef = useRef(null);
  useEffect(() => { gridRef.current?.querySelector(`[data-day="${focus}"]`)?.focus({ preventScroll: true }); }, [focus]);
  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7;
  const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, index) => new Date(view.getFullYear(), view.getMonth(), index + 1))];
  const today = toISODate(new Date());
  const disabled = iso => (min && iso < min) || (max && iso > max);
  const move = (date, delta) => { const next = new Date(date); next.setDate(next.getDate() + delta); setView(new Date(next.getFullYear(), next.getMonth(), 1)); setFocus(toISODate(next)); };
  const onKeyDown = (event, date) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];
    if (step) { event.preventDefault(); move(date, step); }
  };
  const shift = delta => setView(current => new Date(current.getFullYear(), current.getMonth() + delta, 1));
  return <div className="ck-calendar" role="group" aria-label={label}>
    <div className="ck-calendar__head">
      <button type="button" className="ck-calendar__nav" aria-label="Previous month" onClick={() => shift(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg></button>
      <b aria-live="polite">{view.toLocaleDateString(locale, { month: 'long', year: 'numeric' })}</b>
      <button type="button" className="ck-calendar__nav" aria-label="Next month" onClick={() => shift(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></button>
    </div>
    <div ref={gridRef} className="ck-calendar__grid" role="grid">
      {WEEKDAYS.map(day => <span key={day} className="ck-calendar__dow" aria-hidden="true">{day}</span>)}
      {cells.map((date, index) => {
        if (!date) return <span key={`blank-${index}`} />;
        const iso = toISODate(date);
        return <button key={iso} type="button" data-day={iso} tabIndex={iso === focus ? 0 : -1} disabled={disabled(iso)} aria-pressed={iso === value || iso === rangeStart || iso === rangeEnd} aria-current={iso === today ? 'date' : undefined}
          aria-label={date.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          className={cx('ck-calendar__day', (iso === value || iso === rangeStart || iso === rangeEnd) && 'is-selected', rangeStart && rangeEnd && iso > rangeStart && iso < rangeEnd && 'is-in-range', iso === today && 'is-today', marks[iso] && 'has-mark')} onKeyDown={event => onKeyDown(event, date)} onClick={() => { setFocus(iso); onChange?.(iso); }}>
          {date.getDate()}
        </button>;
      })}
    </div>
  </div>;
}

// Button that opens a Calendar in a popover; value is YYYY-MM-DD.
export function DatePicker({ value, onChange, min, max, placeholder = 'Pick a date', label = 'Date', locale, className, clearable = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    alignPop(ref.current);
    const onDown = event => { if (!ref.current?.contains(event.target)) setOpen(false); };
    const onKey = event => { if (event.key === 'Escape') { event.stopPropagation(); setOpen(false); ref.current?.querySelector('.ck-datepicker__button')?.focus(); } };
    document.addEventListener('mousedown', onDown); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);
  const date = fromISODate(value);
  return <div ref={ref} className={cx('ck-datepicker', className)}>
    <button type="button" className="ck-input ck-datepicker__button" aria-haspopup="dialog" aria-expanded={open} aria-label={`${label}: ${date ? date.toLocaleDateString(locale) : 'not set'}`} onClick={() => setOpen(value => !value)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
      <span className={date ? '' : 'ck-datepicker__placeholder'}>{date ? date.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' }) : placeholder}</span>
    </button>
    {clearable && value && <button type="button" className="ck-search__clear" aria-label={`Clear ${label}`} onClick={() => onChange?.('')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8l8 8M16 8l-8 8" /></svg></button>}
    {open && <div className="ck-datepicker__pop" role="dialog" aria-label={label}><Calendar value={value} min={min} max={max} locale={locale} label={label} onChange={iso => { onChange?.(iso); setOpen(false); }} /></div>}
  </div>;
}

// Date + time in one control; value is the datetime-local format YYYY-MM-DDTHH:mm.
export function DateTimePicker({ value, onChange, min, max, label = 'Date and time', locale, className, defaultTime = '23:59', required }) {
  const [date = '', time = ''] = String(value || '').split('T');
  const set = (nextDate, nextTime) => onChange?.(nextDate ? `${nextDate}T${nextTime || defaultTime}` : '');
  return <div className={cx('ck-datetime', className)} role="group" aria-label={label}>
    <DatePicker value={date} min={min?.slice(0, 10)} max={max?.slice(0, 10)} locale={locale} label={`${label} date`} onChange={next => set(next, time)} />
    <input type="time" className="ck-input ck-datetime__time" aria-label={`${label} time`} value={time.slice(0, 5)} required={required} disabled={!date} onChange={event => set(date, event.target.value)} />
  </div>;
}

// Flips a popover to the right edge of its trigger when it would run off the screen.
const alignPop = root => requestAnimationFrame(() => {
  const pop = root?.querySelector('.ck-datepicker__pop');
  if (pop && pop.getBoundingClientRect().right > window.innerWidth - 8) pop.classList.add('is-end');
});

const usePopover = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    alignPop(ref.current);
    const onDown = event => { if (!ref.current?.contains(event.target)) setOpen(false); };
    const onKey = event => { if (event.key === 'Escape') { event.stopPropagation(); setOpen(false); ref.current?.querySelector('button')?.focus(); } };
    document.addEventListener('mousedown', onDown); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);
  return [open, setOpen, ref];
};

// From–to dates in one popover: first tap sets the start, second the end. value = { from, to } as YYYY-MM-DD.
export function DateRangePicker({ value = {}, onChange, min, max, label = 'Dates', placeholder = 'Any date', locale, className }) {
  const [open, setOpen, ref] = usePopover();
  const [picking, setPicking] = useState(null);
  const { from = '', to = '' } = value;
  const fmt = iso => fromISODate(iso)?.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
  const text = from && to ? `${fmt(from)} – ${fmt(to)}` : from ? `From ${fmt(from)}` : to ? `Until ${fmt(to)}` : placeholder;
  const pick = iso => {
    if (!picking) { setPicking(iso); onChange?.({ from: iso, to: '' }); return; }
    const [a, b] = iso < picking ? [iso, picking] : [picking, iso];
    setPicking(null); onChange?.({ from: a, to: b }); setOpen(false);
  };
  return <div ref={ref} className={cx('ck-datepicker ck-daterange', className)}>
    <button type="button" className="ck-input ck-datepicker__button" aria-haspopup="dialog" aria-expanded={open} aria-label={`${label}: ${from || to ? text : 'any'}`} onClick={() => { setPicking(null); setOpen(current => !current); }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
      <span className={from || to ? '' : 'ck-datepicker__placeholder'}>{text}</span>
    </button>
    {(from || to) && <button type="button" className="ck-search__clear" aria-label={`Clear ${label}`} onClick={() => { setPicking(null); onChange?.({ from: '', to: '' }); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8l8 8M16 8l-8 8" /></svg></button>}
    {open && <div className="ck-datepicker__pop" role="dialog" aria-label={label}>
      <p className="ck-daterange__hint" aria-live="polite">{picking ? 'Now pick the end date' : 'Pick the start date'}</p>
      <Calendar rangeStart={from} rangeEnd={to} min={min} max={max} locale={locale} label={label} onChange={pick} />
    </div>}
  </div>;
}

// Compact filter select with its label inside, sized to sit next to SearchField and Segmented size="md".
export const FilterSelect = forwardRef(function FilterSelect({ label, icon, className, children, ...props }, ref) {
  return <label className={cx('ck-filter', className)}>
    {icon}<span className="ck-filter__label">{label}</span>
    <select ref={ref} aria-label={label} {...props}>{children}</select>
  </label>;
});

// Floating bar for actions on selected rows: "3 selected", the actions, Clear. Hidden when nothing is selected.
export function SelectionBar({ count = 0, noun = 'selected', onClear, children, className }) {
  if (!count) return null;
  return <div className={cx('ck-selbar', className)} role="region" aria-label="Selection actions">
    <strong className="ck-selbar__count" aria-live="polite">{count} {noun}</strong>
    <div className="ck-selbar__actions">{children}</div>
    {onClear && <button type="button" className="ck-btn ck-btn--ghost ck-btn--sm" onClick={onClear}>Clear</button>}
  </div>;
}

// Pricing plan: name, price with period, a feature list with ticks and one action. `featured` adds the accent ring and badge.
export function PlanCard({ name, price, period, description, features = [], action, featured = false, badge, className }) {
  return <section className={cx('ck-plan', featured && 'is-featured', className)} aria-label={name}>
    <div className="ck-plan__head"><h3>{name}</h3>{badge && <span className="ck-badge ck-badge--accent">{badge}</span>}</div>
    <p className="ck-plan__price"><strong>{price}</strong>{period && <span>{period}</span>}</p>
    {description && <p className="ck-plan__desc">{description}</p>}
    <ul className="ck-plan__features">{features.map(feature => <li key={String(feature)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>{feature}</li>)}</ul>
    {action && <div className="ck-plan__action">{action}</div>}
  </section>;
}

// Drop zone + file button. Shows an image preview when `preview` is a URL.
export function FileDrop({ accept, onFile, preview, onClear, label = 'Drop a file here or browse', hint, disabled, className }) {
  const [over, setOver] = useState(false);
  const input = useRef(null);
  const take = files => { const file = files?.[0]; if (file && !disabled) onFile?.(file); };
  return <div className={cx('ck-filedrop', over && 'is-over', preview && 'has-preview', className)}
    onDragOver={event => { event.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={event => { event.preventDefault(); setOver(false); take(event.dataTransfer.files); }}>
    {preview ? <img src={preview} alt="" className="ck-filedrop__preview" /> : <svg viewBox="0 0 24 24" aria-hidden="true" className="ck-filedrop__icon"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" /></svg>}
    <div className="ck-filedrop__text"><button type="button" className="ck-filedrop__browse" disabled={disabled} onClick={() => input.current?.click()}>{label}</button>{hint && <span>{hint}</span>}</div>
    {preview && onClear && <button type="button" className="ck-btn ck-btn--secondary ck-btn--sm" onClick={onClear}>Remove</button>}
    <input ref={input} type="file" accept={accept} hidden onChange={event => { take(event.target.files); event.target.value = ''; }} />
  </div>;
}

// Read-only text (a prompt, a script, a sample) with a one-tap copy button.
export function CopyBlock({ text, label = 'Copy', copiedLabel = 'Copied', maxHeight = 220, className }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => { if (!copied) return undefined; const timer = setTimeout(() => setCopied(false), 1600); return () => clearTimeout(timer); }, [copied]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); } catch {
      const area = document.createElement('textarea'); area.value = text; document.body.appendChild(area); area.select(); document.execCommand('copy'); area.remove();
    }
    setCopied(true);
  };
  return <div className={cx('ck-copyblock', className)}>
    <pre style={{ maxHeight }} tabIndex={0}>{text}</pre>
    <button type="button" className={cx('ck-btn ck-btn--sm', copied ? 'ck-btn--secondary' : 'ck-btn--primary', 'ck-copyblock__button')} onClick={copy} aria-live="polite">{copied ? copiedLabel : label}</button>
  </div>;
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

export * from './exam';
