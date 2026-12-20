// Exam frame shared by SAT and IELTS: shell, header, timer, settings, split pane, passage (highlight and
// locate), audio, question palette and grid. Exam-specific answers live in ../sat and ../ielts.
// The app owns timing, answers and submission; these components render state and report changes.
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { cx } from '../core/internal.js';
import { Segmented } from '../core/input.js';

// ——— Time ———

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

// Seconds left until `endsAt` (ms timestamp), ticking 4x a second; calls onExpire once at zero.
export function useCountdown(endsAt, onExpire) {
  const [now, setNow] = useState(() => Date.now());
  const expireRef = useRef(onExpire);
  const firedRef = useRef(false);
  expireRef.current = onExpire;
  useEffect(() => {
    firedRef.current = false;
    if (!endsAt) return undefined;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [endsAt]);
  const left = endsAt ? Math.max(0, Math.ceil((endsAt - now) / 1000)) : null;
  useEffect(() => {
    if (left === 0 && !firedRef.current) { firedRef.current = true; expireRef.current?.(); }
  }, [left]);
  return left;
}

// display: 'clock' (12:05) or 'minutes' ("12 minutes left", as on the computer-delivered IELTS; seconds in the last minute).
const minutesLeft = s => (s == null ? '' : s >= 60 ? `${Math.ceil(s / 60)} minutes left` : `${s} seconds left`);
// flashAt: seconds left at which the clock flashes for 10 s (the computer test flashes at 10 and 5 minutes).
export function ExamTimer({ seconds, warnAt = 300, flashAt = [], display = 'clock', hideable = true, label = 'Time remaining', hideLabel = 'Hide', showLabel = 'Show', className }) {
  const [hidden, setHidden] = useState(false);
  const warn = seconds != null && seconds <= warnAt;
  const flash = seconds != null && flashAt.some(at => seconds <= at && seconds > at - 10);
  return (
    <div className={cx('ck-exam-timer', `ck-exam-timer--${display}`, warn && 'is-warn', flash && 'is-flash', hidden && 'is-hidden', className)}>
      {display === 'minutes' && !hidden && <svg className="ck-exam-timer__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M9 2h6" /></svg>}
      <span role="timer" aria-label={label} className="ck-exam-timer__value">{hidden ? '' : display === 'minutes' ? minutesLeft(seconds) : formatClock(seconds)}</span>
      {hideable && <button type="button" className="ck-exam-timer__toggle" onClick={() => setHidden(value => !value)}>{hidden ? showLabel : hideLabel}</button>}
    </div>
  );
}

// ——— Shell ———

// Full-screen test frame: header, scrolling body, optional footer (IELTS puts the question palette there).
// textSize: 'xs' | 'sm' | 'md' | 'lg' | 'xl'. contrast: 'standard' | 'cream' | 'white-on-black' | 'yellow-on-black'.
// hidden: covers the questions (the computer test's Hide button) until onResume; the clock keeps running.
export function ExamShell({ layout = 'sat', textSize = 'md', contrast = 'standard', header, footer, hidden = false, onResume, labels = {}, className, children }) {
  const t = { hidden: 'Your screen is hidden', resume: 'Resume test', ...labels };
  return (
    <div className={cx('ck-exam', `ck-exam--${layout}`, `ck-exam--text-${textSize}`, contrast !== 'standard' && `ck-exam--${contrast}`, className)} data-exam-layout={layout}>
      {header && <header className="ck-exam__head">{header}</header>}
      <main className="ck-exam__body" inert={hidden ? true : undefined}>{children}</main>
      {footer && <footer className="ck-exam__foot" inert={hidden ? true : undefined}>{footer}</footer>}
      {hidden && <div className="ck-exam__cover" role="dialog" aria-modal="true" aria-label={t.hidden}><p>{t.hidden}</p><button type="button" className="ck-btn ck-btn--primary" onClick={onResume} autoFocus>{t.resume}</button></div>}
    </div>
  );
}

export function ExamHeader({ title, subtitle, timer, children }) {
  return (
    <div className="ck-exam-header">
      <div className="ck-exam-header__titles"><strong>{title}</strong>{subtitle && <span>{subtitle}</span>}</div>
      <div className="ck-exam-header__timer">{timer}</div>
      <div className="ck-exam-header__tools">{children}</div>
    </div>
  );
}

const TEXT_SIZES = [{ value: 'xs', label: 'Smallest' }, { value: 'sm', label: 'Small' }, { value: 'md', label: 'Standard' }, { value: 'lg', label: 'Large' }, { value: 'xl', label: 'Largest' }];
const CONTRASTS = [{ value: 'standard', label: 'Standard' }, { value: 'cream', label: 'Cream' }, { value: 'white-on-black', label: 'White on black' }, { value: 'yellow-on-black', label: 'Yellow on black' }];
// Header "Settings" button: a text size slider and colour swatches, as on the computer-delivered test.
// compact: a menu icon only (the computer test keeps its options behind ☰).
export function ExamSettings({ textSize = 'md', onTextSize, contrast = 'standard', onContrast, compact = false, label = 'Settings', textLabel = 'Text size', contrastLabel = 'Colours', className }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const size = Math.max(0, TEXT_SIZES.findIndex(option => option.value === textSize));
  useEffect(() => {
    if (!open) return undefined;
    const close = event => { if (!root.current?.contains(event.target)) setOpen(false); };
    const key = event => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', key); };
  }, [open]);
  return (
    <div ref={root} className={cx('ck-exam-settings', className)}>
      <button type="button" className={cx('ck-exam-tool', compact && 'ck-exam-tool--icon')} aria-expanded={open} aria-label={compact ? label : undefined} title={compact ? label : undefined} onClick={() => setOpen(!open)}>
        {compact
          ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
          : <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>{label}</>}
      </button>
      {open && (
        <div className="ck-exam-settings__panel" role="dialog" aria-label={label}>
          <div><span>{textLabel} <b>{TEXT_SIZES[size].label}</b></span>
            <div className="ck-exam-settings__size"><span aria-hidden="true">A</span>
              <input type="range" min="0" max={TEXT_SIZES.length - 1} step="1" value={size} aria-label={textLabel} aria-valuetext={TEXT_SIZES[size].label}
                onChange={event => onTextSize?.(TEXT_SIZES[Number(event.target.value)].value)} />
              <span aria-hidden="true">A</span></div></div>
          <div><span>{contrastLabel}</span>
            <div className="ck-exam-settings__themes" role="radiogroup" aria-label={contrastLabel}>
              {CONTRASTS.map(option => <button key={option.value} type="button" role="radio" aria-checked={contrast === option.value} className={`ck-exam-theme ck-exam-theme--${option.value}`}
                onClick={() => onContrast?.(option.value)}><i aria-hidden="true">Aa</i>{option.label}</button>)}
            </div></div>
        </div>
      )}
    </div>
  );
}

// Bottom-right controls of the computer test: previous and next question as square arrows, then submit (a tick).
export function ExamNav({ onPrev, onNext, prevDisabled, nextDisabled, onSubmit, labels = {}, className }) {
  const t = { prev: 'Previous question', next: 'Next question', submit: 'Submit', ...labels };
  return (
    <div className={cx('ck-exam-nav', className)}>
      <button type="button" className="ck-exam-nav__arrow" aria-label={t.prev} title={t.prev} disabled={prevDisabled} onClick={onPrev}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
      <button type="button" className="ck-exam-nav__arrow" aria-label={t.next} title={t.next} disabled={nextDisabled} onClick={onNext}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
      {onSubmit && <button type="button" className="ck-exam-nav__submit" onClick={onSubmit}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t.submit}</button>}
    </div>
  );
}

// Banner at the top of a part: "Part 1" + "Listen and answer questions 1–10."
export function PartBanner({ title, children }) {
  return <div className="ck-part-banner"><strong>{title}</strong>{children && <span>{children}</span>}</div>;
}

// Two panes with a draggable, keyboard-adjustable divider. `ratio` is the start pane's share (0–1).
export function SplitPane({ start, end, defaultRatio = 0.5, min = 0.25, label = 'Resize panes', className }) {
  const [ratio, setRatio] = useState(defaultRatio);
  const ref = useRef(null);
  const clamp = useCallback(value => Math.min(1 - min, Math.max(min, value)), [min]);
  const onPointerDown = event => {
    event.preventDefault();
    const box = ref.current.getBoundingClientRect();
    const move = e => setRatio(clamp((e.clientX - box.left) / box.width));
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  const onKeyDown = event => {
    const step = { ArrowLeft: -0.05, ArrowRight: 0.05 }[event.key];
    if (step) { event.preventDefault(); setRatio(value => clamp(value + step)); }
    if (event.key === 'Home') { event.preventDefault(); setRatio(min); }
    if (event.key === 'End') { event.preventDefault(); setRatio(1 - min); }
  };
  return (
    <div ref={ref} className={cx('ck-split', className)} style={{ '--ck-split': `${ratio * 100}%` }}>
      <div className="ck-split__pane">{start}</div>
      <div role="separator" tabIndex={0} aria-orientation="vertical" aria-label={label} aria-valuemin={Math.round(min * 100)} aria-valuemax={Math.round((1 - min) * 100)} aria-valuenow={Math.round(ratio * 100)}
        className="ck-split__divider" onPointerDown={onPointerDown} onKeyDown={onKeyDown}><i /></div>
      <div className="ck-split__pane">{end}</div>
    </div>
  );
}

// ——— Passage: highlight and locate ———

const textNodesIn = (root, range) => {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) if (node.nodeValue.trim() && (!range || range.intersectsNode(node))) nodes.push(node);
  return nodes;
};
// Wraps every text node a range covers in its own element, so a selection across paragraphs still works.
function wrapRange(root, range, className) {
  const marks = [];
  for (const node of textNodesIn(root, range)) {
    let target = node;
    const start = node === range.startContainer ? range.startOffset : 0;
    const end = node === range.endContainer ? range.endOffset : node.nodeValue.length;
    if (end <= start) continue;
    if (end < target.nodeValue.length) target.splitText(end);
    if (start > 0) target = target.splitText(start);
    const mark = document.createElement('mark');
    mark.className = className;
    target.parentNode.insertBefore(mark, target);
    mark.appendChild(target);
    marks.push(mark);
  }
  return marks;
}
const unwrap = mark => { const parent = mark.parentNode; while (mark.firstChild) parent.insertBefore(mark.firstChild, mark); parent.removeChild(mark); parent.normalize(); };
// Finds `quote` in the container's text, ignoring case, spacing and curly quotes; returns a Range or null.
function findText(root, quote) {
  const norm = ch => ch.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').toLowerCase();
  const map = [];
  let text = '';
  for (const node of textNodesIn(root)) {
    for (let i = 0; i < node.nodeValue.length; i++) {
      const ch = node.nodeValue[i];
      if (/\s/.test(ch)) { if (text && !text.endsWith(' ')) { text += ' '; map.push([node, i]); } continue; }
      text += norm(ch); map.push([node, i]);
    }
    if (text && !text.endsWith(' ')) { text += ' '; map.push([node, node.nodeValue.length]); }
  }
  const needle = norm(String(quote).replace(/\s+/g, ' ').trim());
  const at = needle ? text.indexOf(needle) : -1;
  if (at < 0) return null;
  const range = document.createRange();
  const [startNode, startOffset] = map[at];
  const [endNode, endOffset] = map[at + needle.length - 1];
  range.setStart(startNode, startOffset);
  range.setEnd(endNode, endOffset + 1);
  return range;
}
const serialise = body => { const copy = body.cloneNode(true); copy.querySelectorAll('mark.ck-evidence').forEach(unwrap); return copy.innerHTML; };

// Highlight colours offered in the passage bar; the first is the default.
export const HIGHLIGHT_COLORS = ['yellow', 'green', 'blue', 'pink', 'orange'];
const HL_NAMES = { yellow: 'Yellow', green: 'Green', blue: 'Blue', pink: 'Pink', orange: 'Orange' };
const colourOf = mark => HIGHLIGHT_COLORS.find(c => mark.classList.contains(`ck-hl--${c}`)) || 'yellow';
// Every piece of one highlight shares data-hl, so recolouring or clearing one piece changes all of it.
const piecesOf = (root, mark) => (mark.dataset.hl ? [...root.querySelectorAll(`mark.ck-hl[data-hl="${mark.dataset.hl}"]`)] : [mark]);
const paint = (marks, colour) => marks.forEach(m => { HIGHLIGHT_COLORS.forEach(c => m.classList.remove(`ck-hl--${c}`)); m.classList.add(`ck-hl--${colour}`); });

// Reading text: serif, comfortable measure. `html` is already sanitised by the app.
// highlightable: select text to get a colour bar; click a highlight to recolour or clear it. onHighlightChange(html)
// returns the text with <mark class="ck-hl ck-hl--colour">, so the app can keep highlights per part.
// evidence: a quote to mark and scroll to (review "Locate").
export function PassagePane({ title, subtitle, html, highlightable = false, onHighlightChange, evidence, colors = HIGHLIGHT_COLORS, labels = {}, className, children }) {
  const t = { highlight: 'Highlight', clear: 'Clear', notFound: 'This part of the text could not be found.', ...HL_NAMES, ...labels };
  const article = useRef(null);
  const body = useRef(null);
  const [bar, setBar] = useState(null);
  const [missing, setMissing] = useState(false);
  // React re-applies innerHTML whenever this object changes identity, which would wipe highlights and evidence marks.
  const inner = useMemo(() => (html != null ? { __html: html } : null), [html]);

  useLayoutEffect(() => {
    const root = body.current;
    if (!root) return;
    root.querySelectorAll('mark.ck-evidence').forEach(unwrap);
    setMissing(false);
    if (!evidence) return;
    const range = findText(root, evidence);
    if (!range) { setMissing(true); return; }
    const [first] = wrapRange(root, range, 'ck-evidence');
    first?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [evidence, html]);

  const place = rect => { const box = article.current.getBoundingClientRect(); return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top }; };
  // Select text, then release or right-click (as on the computer test) to highlight; click a highlight to change it.
  const openBar = event => {
    if (!highlightable) return false;
    const mark = event.target.closest?.('mark.ck-hl');
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed && body.current.contains(selection.anchorNode)) {
      const range = selection.getRangeAt(0);
      setBar({ ...place(range.getBoundingClientRect()), range: range.cloneRange() });
      return true;
    }
    if (mark) { setBar({ ...place(mark.getBoundingClientRect()), mark, colour: colourOf(mark) }); return true; }
    setBar(null);
    return false;
  };
  const onMouseUp = event => { if (event.button === 0) openBar(event); };
  const onContextMenu = event => { if (openBar(event)) event.preventDefault(); };
  const commit = () => { setBar(null); window.getSelection()?.removeAllRanges(); onHighlightChange?.(serialise(body.current)); };
  const highlight = colour => {
    if (bar.mark) paint(piecesOf(body.current, bar.mark), colour);
    else {
      const marks = wrapRange(body.current, bar.range, 'ck-hl');
      const id = Math.random().toString(36).slice(2, 9);
      marks.forEach(m => { m.dataset.hl = id; });
      paint(marks, colour);
    }
    commit();
  };
  const clear = () => {
    const marks = bar.mark ? piecesOf(body.current, bar.mark) : [...body.current.querySelectorAll('mark.ck-hl')].filter(m => bar.range.intersectsNode(m));
    marks.forEach(unwrap);
    commit();
  };

  return (
    <article ref={article} className={cx('ck-passage', className)}>
      {title && <h2 className="ck-passage__title">{title}</h2>}
      {subtitle && <p className="ck-passage__sub">{subtitle}</p>}
      {missing && <p className="ck-passage__missing" role="status">{t.notFound}</p>}
      {inner
        ? <div ref={body} className="ck-passage__body" onMouseUp={onMouseUp} onContextMenu={onContextMenu} dangerouslySetInnerHTML={inner} />
        : <div ref={body} className="ck-passage__body" onMouseUp={onMouseUp} onContextMenu={onContextMenu}>{children}</div>}
      {bar && (
        <div className="ck-hl-bar" style={{ left: bar.x, top: bar.y }} role="toolbar" aria-label={t.highlight} onMouseDown={event => event.preventDefault()}>
          {colors.map(colour => (
            <button key={colour} type="button" className={`ck-hl-bar__swatch ck-hl--${colour}`} aria-label={`${t.highlight} ${t[colour] || colour}`} aria-pressed={bar.colour === colour} onClick={() => highlight(colour)} />
          ))}
          <button type="button" className="ck-hl-bar__clear" onClick={clear}>{t.clear}</button>
        </div>
      )}
    </article>
  );
}

// ——— Audio ———

// mode="exam": one play, no pause or seeking (IELTS Listening); volume only. mode="review": full controls.
// compact: only the play button (until it starts, in exam mode) and the volume, for the header of the Listening test.
export function AudioPlayer({ src, mode = 'review', compact = false, startAt = 0, autoPlay = false, onEnded, onProgress, label = 'Audio', playLabel = 'Play', pauseLabel = 'Pause', className }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const exam = mode === 'exam';
  useEffect(() => {
    const audio = ref.current;
    if (!audio) return undefined;
    const onMeta = () => { setDuration(audio.duration || 0); if (startAt) audio.currentTime = startAt; };
    audio.addEventListener('loadedmetadata', onMeta);
    return () => audio.removeEventListener('loadedmetadata', onMeta);
  }, [src, startAt]);
  useEffect(() => { if (ref.current) ref.current.volume = volume; }, [volume]);
  useEffect(() => {
    if (autoPlay && ref.current) ref.current.play().then(() => setStarted(true)).catch(() => {});
  }, [autoPlay, src]);
  const toggle = () => {
    const audio = ref.current;
    if (!audio) return;
    if (audio.paused) { audio.play().catch(() => {}); setStarted(true); } else if (!exam) audio.pause();
  };
  return (
    <div className={cx('ck-audio', exam && 'ck-audio--exam', compact && 'ck-audio--compact', compact && started && 'is-started', className)} role="group" aria-label={label}>
      <audio ref={ref} src={src} preload="auto"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); onEnded?.(); }}
        onTimeUpdate={event => { setTime(event.currentTarget.currentTime); onProgress?.(event.currentTarget.currentTime); }} />
      <button type="button" className="ck-audio__play" onClick={toggle} disabled={exam && started} aria-label={playing ? pauseLabel : playLabel}>
        {playing ? <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          : <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>}
      </button>
      {exam
        ? <div className="ck-audio__track" aria-hidden="true"><i style={{ width: `${duration ? (time / duration) * 100 : 0}%` }} /></div>
        : <input type="range" className="ck-audio__seek" aria-label="Seek" min={0} max={duration || 0} step={0.1} value={time} onChange={event => { ref.current.currentTime = Number(event.target.value); }} />}
      <span className="ck-audio__time">{formatClock(time)} / {formatClock(duration)}</span>
      {compact && <svg className="ck-audio__speaker" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>}
      <input type="range" className="ck-audio__volume" aria-label="Volume" min={0} max={1} step={0.05} value={volume} onChange={event => setVolume(Number(event.target.value))} />
    </div>
  );
}

// ——— Navigation ———

// IELTS bottom palette: every part shows "answered of total"; the current part expands to numbered buttons.
// parts: [{ label: 'Part 1', items: [{ id, label: '1', answered, flagged, status }] }]
// status (review): 'correct' | 'wrong' | 'skipped' colours the item; flagged items carry a flag.
export function QuestionPalette({ parts = [], currentId, onSelect, label = 'Questions', ofLabel = 'of', className }) {
  return (
    <nav className={cx('ck-palette', className)} aria-label={label}>
      {parts.map(part => {
        const isCurrent = part.items.some(item => item.id === currentId);
        const answered = part.items.filter(item => (item.status ? item.status === 'correct' : item.answered)).length;
        return (
          <div key={part.label} className={cx('ck-palette__part', isCurrent && 'is-current')}>
            <button type="button" className="ck-palette__label" onClick={() => part.items[0] && onSelect?.(part.items[0].id)}>
              <strong>{part.label}</strong>{!isCurrent && <span>{answered} {ofLabel} {part.items.length}</span>}
            </button>
            {isCurrent && (
              <ol className="ck-palette__items">
                {part.items.map(item => (
                  <li key={item.id}>
                    <button type="button" onClick={() => onSelect?.(item.id)} aria-current={item.id === currentId ? 'step' : undefined}
                      aria-label={`Question ${item.label}${item.status ? `, ${item.status}` : item.answered ? ', answered' : ''}${item.flagged ? ', marked for review' : ''}`}
                      className={cx('ck-palette__item', item.answered && 'is-answered', item.flagged && 'is-flagged', item.status && `is-${item.status}`)}>{item.label}</button>
                  </li>
                ))}
              </ol>
            )}
          </div>
        );
      })}
    </nav>
  );
}

// Compact grid of question numbers (SAT-style review popover, IELTS review screen).
export function QuestionGrid({ items = [], currentId, onSelect, label = 'Questions', className }) {
  return (
    <ol className={cx('ck-qgrid', className)} aria-label={label}>
      {items.map(item => (
        <li key={item.id}>
          <button type="button" onClick={() => onSelect?.(item.id)} aria-current={item.id === currentId ? 'step' : undefined}
            className={cx('ck-palette__item', item.answered && 'is-answered', item.flagged && 'is-flagged', item.status && `is-${item.status}`)}>{item.label}</button>
        </li>
      ))}
    </ol>
  );
}

export function ReviewToggle({ flagged = false, onChange, label = 'Mark for review', className }) {
  return (
    <button type="button" aria-pressed={flagged} className={cx('ck-review-toggle', className)} onClick={() => onChange?.(!flagged)}>
      <svg viewBox="0 0 24 24" fill={flagged ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M6 21V4h11l-2 4 2 4H6" /></svg>
      {label}
    </button>
  );
}

// ——— Questions ———

// "Questions 1–5" + instructions ("Write NO MORE THAN TWO WORDS…"), then the items.
export function QuestionGroup({ range, instructions, className, children }) {
  return (
    <section className={cx('ck-qgroup', className)}>
      {range && <h3 className="ck-qgroup__range">{range}</h3>}
      {instructions && <div className="ck-qgroup__instructions">{instructions}</div>}
      <div className="ck-qgroup__items">{children}</div>
    </section>
  );
}

// status (review): 'correct' | 'wrong' | 'skipped' colours the number.
export function QuestionItem({ id, number, prompt, active = false, status, className, children }) {
  return (
    <div id={id} className={cx('ck-qitem', active && 'is-active', status && `is-${status}`, className)}>
      {number != null && <span className="ck-qitem__num">{number}</span>}
      <div className="ck-qitem__main">{prompt && <div className="ck-qitem__prompt">{prompt}</div>}{children}</div>
    </div>
  );
}

