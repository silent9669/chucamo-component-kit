import React, { useState } from 'react';
import { cx } from './internal.js';

export function Card({ as: Tag = 'div', interactive = false, pad = true, className, children, ...props }) {
  return <Tag className={cx('ck-card', pad && 'ck-card--pad', interactive && 'ck-card--interactive', className)} {...props}>{children}</Tag>;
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

// Floating bar for actions on selected rows: "3 selected", the actions, Clear. Hidden when nothing is selected.
export function SelectionBar({ count = 0, noun = 'selected', onClear, children, className }) {
  if (!count) return null;
  return <div className={cx('ck-selbar', className)} role="region" aria-label="Selection actions">
    <strong className="ck-selbar__count" aria-live="polite">{count} {noun}</strong>
    <div className="ck-selbar__actions">{children}</div>
    {onClear && <button type="button" className="ck-btn ck-btn--ghost ck-btn--sm" onClick={onClear}>Clear</button>}
  </div>;
}

export function Divider({ label }) {
  return label ? <div className="ck-divider ck-divider--label" role="separator"><span>{label}</span></div> : <hr className="ck-divider" />;
}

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
