import React, { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cx, searchIcon, pad2, fromISODate, WEEKDAYS, alignPop, usePopover } from './internal.js';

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

export const toISODate = date => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;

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

// Drop zone + file button. Shows an image preview when `preview` is a URL.
// One file: onFile(file). multiple: onFiles([...files]) for a batch (a test document with its audio and images).
export function FileDrop({ accept, onFile, onFiles, multiple = false, preview, onClear, label = 'Drop a file here or browse', hint, disabled, className }) {
  const [over, setOver] = useState(false);
  const input = useRef(null);
  const take = files => { if (disabled || !files?.length) return; if (multiple) onFiles?.([...files]); else onFile?.(files[0]); };
  return <div className={cx('ck-filedrop', over && 'is-over', preview && 'has-preview', className)}
    onDragOver={event => { event.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={event => { event.preventDefault(); setOver(false); take(event.dataTransfer.files); }}>
    {preview ? <img src={preview} alt="" className="ck-filedrop__preview" /> : <svg viewBox="0 0 24 24" aria-hidden="true" className="ck-filedrop__icon"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" /></svg>}
    <div className="ck-filedrop__text"><button type="button" className="ck-filedrop__browse" disabled={disabled} onClick={() => input.current?.click()}>{label}</button>{hint && <span>{hint}</span>}</div>
    {preview && onClear && <button type="button" className="ck-btn ck-btn--secondary ck-btn--sm" onClick={onClear}>Remove</button>}
    <input ref={input} type="file" accept={accept} multiple={multiple} hidden onChange={event => { take(event.target.files); event.target.value = ''; }} />
  </div>;
}

// 1–5 star rating; read-only when onChange is missing.
export function Rating({ value = 0, onChange, label = 'Rating', max = 5 }) {
  return <div className="ck-rating" role={onChange ? 'radiogroup' : 'img'} aria-label={onChange ? label : `${label}: ${value} of ${max}`}>
    {Array.from({ length: max }, (_, i) => { const n = i + 1; const star = <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m12 2.8 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L3 9.4l6.2-.9z" /></svg>;
      return onChange ? <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={`${n} of ${max}`} className={cx(n <= value && 'is-on')} onClick={() => onChange(n)}>{star}</button>
        : <span key={n} className={cx(n <= value && 'is-on')}>{star}</span>; })}
  </div>;
}
