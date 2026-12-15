import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cx } from './internal.js';
import { IconButton } from './action.js';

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
