import React, { forwardRef, useEffect, useRef, useState } from 'react';
import { cx } from './internal.js';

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

// "‹ Back to …" link for sub pages. Pass `as` (e.g. react-router Link) and its props.
export function BackLink({ as: Tag = 'a', children = 'Back', icon, className, ...props }) {
  return <Tag className={cx('ck-back', className)} {...props}>
    {icon || <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>}
    <span>{children}</span>
  </Tag>;
}
