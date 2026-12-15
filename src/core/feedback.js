import React, { useEffect, useState } from 'react';
import { cx, toastListeners } from './internal.js';

export function EmptyState({ icon, title, children, action }) {
  return <div className="ck-empty">{icon && <span className="ck-empty__icon" aria-hidden="true">{icon}</span>}<h3>{title}</h3>{children && <p>{children}</p>}{action}</div>;
}

export function Skeleton({ height = 16, width = '100%', className }) {
  return <div className={cx('ck-skeleton', className)} style={{ height, width }} aria-hidden="true" />;
}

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
