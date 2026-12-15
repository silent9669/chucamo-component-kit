import React from 'react';
import { cx } from './internal.js';

// Rounded square behind an icon, tinted to match what the icon means:
// amber/yellow trophies and coins, orange streaks, green done, blue review, red targets, violet calendars.
export function IconTile({ icon, tone = 'neutral', size = 'md', className }) {
  return <span className={cx('ck-icon-tile', `ck-icon-tile--${tone}`, size !== 'md' && `ck-icon-tile--${size}`, className)} aria-hidden="true">{icon}</span>;
}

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

// Links between the pages of one section (an admin area's sub-pages). items: [{ key, label, to, count }];
// renderLink(item, props) returns the router link; current is the key of the open page.
export function NavTabs({ items = [], current, renderLink, label = 'Sections', className }) {
  const link = renderLink || ((item, props) => <a href={item.to} {...props} />);
  return (
    <nav className={cx('ck-navtabs', className)} aria-label={label}>
      <ul>
        {items.map(item => (
          <li key={item.key}>
            {link(item, {
              className: cx('ck-navtabs__item', item.key === current && 'is-current'),
              'aria-current': item.key === current ? 'page' : undefined,
              children: <>{item.label}{item.count ? <span className="ck-navtabs__count">{item.count}</span> : null}</>
            })}
          </li>
        ))}
      </ul>
    </nav>
  );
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

// Progress through a short flow. steps: ['Choose sets', 'Pick a mode', 'Practise'].
export function Steps({ steps, current = 0, label = 'Progress' }) {
  return <ol className="ck-steps" aria-label={label}>
    {steps.map((step, index) => <li key={step} className={cx(index < current && 'is-done', index === current && 'is-current')} aria-current={index === current ? 'step' : undefined}>
      <span className="ck-steps__dot">{index < current ? '✓' : index + 1}</span><span className="ck-steps__label">{step}</span>
    </li>)}
  </ol>;
}
