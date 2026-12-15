import React, { useEffect, useState } from 'react';
import { cx, THEME_KEY, darkQuery, sun, moon, auto } from './internal.js';
import { Segmented } from './input.js';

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
// The selected option fills with that product's brand colour (SAT black, IELTS red); the rest of the UI stays blue.
export function ProductSwitch({ value = 'sat', onChange, label = 'Product', options = PRODUCTS, className }) {
  return <span className={cx('ck-product-switch', className)} data-product={value}><Segmented label={label} value={value} onChange={onChange} options={options} /></span>;
}

// The product's name in its brand colour (SAT blue, IELTS red), next to the logo. Follows <html data-product> unless `product` is set.
export function ProductMark({ product, className }) {
  const value = product || (typeof document !== 'undefined' && document.documentElement.dataset.product) || 'sat';
  return <span className={cx('ck-product-mark', className)} data-product={product || undefined}>{(PRODUCTS.find(p => p.value === value) || PRODUCTS[0]).label}</span>;
}
