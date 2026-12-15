// Exam layer: compositions for test-taking screens. Layout-agnostic pieces (shell, timer, split pane,
// audio, question nav) take `layout="sat" | "ielts"`; IELTS answer inputs cover the official task types.
// The app owns timing, answers and submission; these components only render state and report changes.
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';

const cx = (...parts) => parts.filter(Boolean).join(' ');
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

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

export function ExamTimer({ seconds, warnAt = 300, hideable = true, label = 'Time remaining', hideLabel = 'Hide', showLabel = 'Show', className }) {
  const [hidden, setHidden] = useState(false);
  const warn = seconds != null && seconds <= warnAt;
  return (
    <div className={cx('ck-exam-timer', warn && 'is-warn', hidden && 'is-hidden', className)}>
      <span role="timer" aria-label={label} className="ck-exam-timer__value">{hidden ? '' : formatClock(seconds)}</span>
      {hideable && <button type="button" className="ck-exam-timer__toggle" onClick={() => setHidden(value => !value)}>{hidden ? showLabel : hideLabel}</button>}
    </div>
  );
}

// ——— Shell ———

// Full-screen test frame: header, scrolling body, optional footer (IELTS puts the question palette there).
export function ExamShell({ layout = 'sat', header, footer, className, children }) {
  return (
    <div className={cx('ck-exam', `ck-exam--${layout}`, className)} data-exam-layout={layout}>
      {header && <header className="ck-exam__head">{header}</header>}
      <main className="ck-exam__body">{children}</main>
      {footer && <footer className="ck-exam__foot">{footer}</footer>}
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

// Reading text: serif, comfortable measure. Pass HTML through `html` (already sanitised by the app) or children.
export function PassagePane({ title, subtitle, html, className, children }) {
  return (
    <article className={cx('ck-passage', className)}>
      {title && <h2 className="ck-passage__title">{title}</h2>}
      {subtitle && <p className="ck-passage__sub">{subtitle}</p>}
      {html != null ? <div className="ck-passage__body" dangerouslySetInnerHTML={{ __html: html }} /> : <div className="ck-passage__body">{children}</div>}
    </article>
  );
}

// ——— Audio ———

// mode="exam": one play, no pause or seeking (IELTS Listening); volume only. mode="review": full controls.
export function AudioPlayer({ src, mode = 'review', startAt = 0, autoPlay = false, onEnded, onProgress, label = 'Audio', playLabel = 'Play', pauseLabel = 'Pause', className }) {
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
    <div className={cx('ck-audio', exam && 'ck-audio--exam', className)} role="group" aria-label={label}>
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
      <input type="range" className="ck-audio__volume" aria-label="Volume" min={0} max={1} step={0.05} value={volume} onChange={event => setVolume(Number(event.target.value))} />
    </div>
  );
}

// ——— Navigation ———

// IELTS bottom palette: every part shows "answered of total"; the current part expands to numbered buttons.
// parts: [{ label: 'Part 1', items: [{ id, label: '1', answered, flagged }] }]
export function QuestionPalette({ parts = [], currentId, onSelect, label = 'Questions', ofLabel = 'of', className }) {
  return (
    <nav className={cx('ck-palette', className)} aria-label={label}>
      {parts.map(part => {
        const isCurrent = part.items.some(item => item.id === currentId);
        const answered = part.items.filter(item => item.answered).length;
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
                      aria-label={`Question ${item.label}${item.answered ? ', answered' : ''}${item.flagged ? ', marked for review' : ''}`}
                      className={cx('ck-palette__item', item.answered && 'is-answered', item.flagged && 'is-flagged')}>{item.label}</button>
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
            className={cx('ck-palette__item', item.answered && 'is-answered', item.flagged && 'is-flagged')}>{item.label}</button>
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

export function QuestionItem({ id, number, prompt, active = false, className, children }) {
  return (
    <div id={id} className={cx('ck-qitem', active && 'is-active', className)}>
      {number != null && <span className="ck-qitem__num">{number}</span>}
      <div className="ck-qitem__main">{prompt && <div className="ck-qitem__prompt">{prompt}</div>}{children}</div>
    </div>
  );
}

// Lettered options. Single choice is a radio group; `multiple` makes checkboxes capped at `max` ("Choose TWO").
export function ChoiceList({ options = [], value, onChange, multiple = false, max, lettered = true, label, name, className }) {
  const autoName = useId();
  const selected = multiple ? (Array.isArray(value) ? value : []) : value;
  const full = multiple && max != null && selected.length >= max;
  const toggle = optionValue => {
    if (!multiple) return onChange?.(optionValue);
    return onChange?.(selected.includes(optionValue) ? selected.filter(v => v !== optionValue) : [...selected, optionValue]);
  };
  return (
    <div role={multiple ? 'group' : 'radiogroup'} aria-label={label} className={cx('ck-choices', className)}>
      {options.map((option, index) => {
        const checked = multiple ? selected.includes(option.value) : selected === option.value;
        return (
          <label key={option.value} className={cx('ck-choice', checked && 'is-checked')}>
            <input type={multiple ? 'checkbox' : 'radio'} name={name || autoName} checked={checked} disabled={!checked && full} onChange={() => toggle(option.value)} />
            {lettered && <span className="ck-choice__letter">{option.letter || LETTERS[index]}</span>}
            <span className="ck-choice__label">{option.label}</span>
          </label>
        );
      })}
    </div>
  );
}

const JUDGEMENTS = {
  tfng: [['TRUE', 'True'], ['FALSE', 'False'], ['NOT GIVEN', 'Not given']],
  ynng: [['YES', 'Yes'], ['NO', 'No'], ['NOT GIVEN', 'Not given']]
};
// TRUE / FALSE / NOT GIVEN (kind="tfng") or YES / NO / NOT GIVEN (kind="ynng"). Values are the official upper-case words.
export function JudgementChoice({ kind = 'tfng', value, onChange, label, labels = {}, className }) {
  const options = JUDGEMENTS[kind].map(([v, l]) => ({ value: v, label: labels[v] || l }));
  return <ChoiceList className={cx('ck-choices--inline', className)} options={options} value={value} onChange={onChange} lettered={false} label={label} />;
}

// Inline numbered blank for completion tasks (sentence, summary, note, table, form, flow-chart).
export function GapInput({ number, value = '', onChange, label, className, ...props }) {
  return (
    <span className={cx('ck-gap', className)}>
      <input type="text" autoComplete="off" spellCheck={false} aria-label={label || `Question ${number}`} placeholder={number != null ? String(number) : undefined}
        value={value} onChange={event => onChange?.(event.target.value)} style={{ '--ck-gap-ch': Math.max(6, value.length + 2) }} {...props} />
    </span>
  );
}

// Plain text with {{n}} placeholders turned into GapInputs; line breaks are kept.
// values: { [n]: string }, onChange(n, text).
export function GapText({ text = '', values = {}, onChange, className }) {
  const parts = text.split(/(\{\{\d+\}\})/g);
  return (
    <div className={cx('ck-gap-text', className)}>
      {parts.map((part, index) => {
        const match = part.match(/^\{\{(\d+)\}\}$/);
        if (match) { const n = Number(match[1]); return <GapInput key={index} number={n} value={values[n] || ''} onChange={v => onChange?.(n, v)} />; }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </div>
  );
}

// Boxed option list shown above matching questions ("List of Headings", "List of People").
export function OptionBank({ title, options = [], className }) {
  return (
    <div className={cx('ck-option-bank', className)}>
      {title && <h4>{title}</h4>}
      <dl>{options.map(option => <div key={option.value}><dt>{option.value}</dt><dd>{option.label}</dd></div>)}</dl>
    </div>
  );
}

// One matching row: number, prompt, and a select of option keys (headings, paragraphs, features, endings).
export function MatchingSelect({ number, prompt, options = [], value = '', onChange, placeholder = 'Choose', className }) {
  const id = useId();
  return (
    <div className={cx('ck-match', className)}>
      {number != null && <span className="ck-qitem__num">{number}</span>}
      <label htmlFor={id} className="ck-match__prompt">{prompt}</label>
      <select id={id} className="ck-input ck-input--sm ck-match__select" value={value} onChange={event => onChange?.(event.target.value)}>
        <option value="">{placeholder}</option>
        {options.map(option => <option key={option.value} value={option.value}>{option.short ? option.value : `${option.value}  ${option.label}`}</option>)}
      </select>
    </div>
  );
}

// ——— Writing ———

export const countWords = text => (String(text || '').trim().match(/\S+/g) || []).length;

export function EssayBox({ value = '', onChange, minWords, label = 'Your answer', wordsLabel = 'Words', className, ...props }) {
  const words = countWords(value);
  return (
    <div className={cx('ck-essay', className)}>
      <textarea className="ck-essay__input" aria-label={label} value={value} spellCheck={false} onChange={event => onChange?.(event.target.value)} {...props} />
      <div className={cx('ck-essay__count', minWords && words < minWords && 'is-short')} aria-live="polite">
        {wordsLabel}: {words}{minWords ? ` / ${minWords}` : ''}
      </div>
    </div>
  );
}

// ——— Speaking ———

// Preparation countdown (optional), then recording up to maxSeconds. onComplete(blob, seconds).
export function SpeakingRecorder({ prepSeconds = 0, maxSeconds = 120, allowRetry = false, onComplete, labels = {}, className }) {
  const t = { start: 'Start', prep: 'Preparation', recording: 'Recording', stop: 'Stop', retry: 'Record again', denied: 'Microphone access is blocked.', ...labels };
  const [phase, setPhase] = useState('idle');
  const [left, setLeft] = useState(0);
  const [url, setUrl] = useState('');
  const recorderRef = useRef(null);
  const startedRef = useRef(0);
  const streamRef = useRef(null);

  useEffect(() => () => streamRef.current?.getTracks().forEach(track => track.stop()), []);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const record = useCallback(async () => {
    try {
      const stream = streamRef.current || await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const chunks = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = event => event.data.size && chunks.push(event.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
        const seconds = Math.round((Date.now() - startedRef.current) / 1000);
        setUrl(URL.createObjectURL(blob));
        setPhase('done');
        onComplete?.(blob, seconds);
      };
      recorderRef.current = recorder;
      startedRef.current = Date.now();
      recorder.start();
      setLeft(maxSeconds);
      setPhase('recording');
    } catch { setPhase('denied'); }
  }, [maxSeconds, onComplete]);

  const stop = useCallback(() => { if (recorderRef.current?.state === 'recording') recorderRef.current.stop(); }, []);

  useEffect(() => {
    if (phase !== 'prep' && phase !== 'recording') return undefined;
    if (left <= 0) { if (phase === 'prep') record(); else stop(); return undefined; }
    const timer = setTimeout(() => setLeft(value => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [phase, left, record, stop]);

  const begin = () => { setUrl(''); if (prepSeconds > 0) { setLeft(prepSeconds); setPhase('prep'); } else record(); };

  return (
    <div className={cx('ck-recorder', `is-${phase}`, className)}>
      {phase === 'idle' && <button type="button" className="ck-btn ck-btn--primary" onClick={begin}>{t.start}</button>}
      {phase === 'prep' && <div className="ck-recorder__status"><span>{t.prep}</span><strong role="timer">{formatClock(left)}</strong></div>}
      {phase === 'recording' && (
        <div className="ck-recorder__status">
          <span className="ck-recorder__dot" aria-hidden="true" /><span>{t.recording}</span><strong role="timer">{formatClock(left)}</strong>
          <button type="button" className="ck-btn ck-btn--secondary ck-btn--sm" onClick={stop}>{t.stop}</button>
        </div>
      )}
      {phase === 'done' && (
        <div className="ck-recorder__status">
          {url && <audio controls src={url} />}
          {allowRetry && <button type="button" className="ck-btn ck-btn--ghost ck-btn--sm" onClick={begin}>{t.retry}</button>}
        </div>
      )}
      {phase === 'denied' && <p className="ck-recorder__error" role="alert">{t.denied}</p>}
    </div>
  );
}

// ——— Scores ———

export const formatBand = band => (band == null || Number.isNaN(Number(band)) ? '–' : Number(band).toFixed(Number(band) % 1 ? 1 : 0));

// IELTS band (0–9 in halves). `size="lg"` for the overall band on a result page.
export function BandScore({ band, label, size = 'md', className }) {
  return (
    <div className={cx('ck-band', `ck-band--${size}`, className)}>
      <strong>{formatBand(band)}</strong>{label && <span>{label}</span>}
    </div>
  );
}
