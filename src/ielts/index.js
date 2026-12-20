// IELTS layer: the official answer types (multiple choice, TRUE/FALSE/NOT GIVEN, matching, completion, essay,
// speaking), each with a review state, plus result and study pieces (band, summary, profile, accuracy, paper grid).
// Review props are the same everywhere: readOnly, correct (the key) and status ('correct' | 'wrong' | 'skipped').
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { cx } from '../core/internal.js';
import { formatClock } from '../exam/index.js';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// Lettered options. Single choice is a radio group; `multiple` makes checkboxes capped at `max` ("Choose TWO").
// Review: readOnly + correct (a value, or an array for multiple) marks the key green and a wrong pick red.
export function ChoiceList({ options = [], value, onChange, multiple = false, max, lettered = true, readOnly = false, correct, label, name, className }) {
  const autoName = useId();
  const selected = multiple ? (Array.isArray(value) ? value : []) : value;
  const keys = correct == null ? null : [].concat(correct);
  const full = multiple && max != null && selected.length >= max;
  const toggle = optionValue => {
    if (readOnly) return undefined;
    if (!multiple) return onChange?.(optionValue);
    return onChange?.(selected.includes(optionValue) ? selected.filter(v => v !== optionValue) : [...selected, optionValue]);
  };
  return (
    <div role={multiple ? 'group' : 'radiogroup'} aria-label={label} className={cx('ck-choices', readOnly && 'is-readonly', className)}>
      {options.map((option, index) => {
        const checked = multiple ? selected.includes(option.value) : selected === option.value;
        const isKey = keys?.includes(option.value);
        const state = keys && (isKey ? 'is-key' : checked ? 'is-wrong' : null);
        return (
          <label key={option.value} className={cx('ck-choice', checked && 'is-checked', state)}>
            <input type={multiple ? 'checkbox' : 'radio'} name={name || autoName} checked={checked} readOnly={readOnly}
              disabled={readOnly ? !checked && !isKey : !checked && full} onChange={() => toggle(option.value)} />
            <span className={cx('ck-choice__mark', multiple && 'is-box')} aria-hidden="true" />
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
export function JudgementChoice({ kind = 'tfng', value, onChange, readOnly, correct, label, labels = {}, className }) {
  const options = JUDGEMENTS[kind].map(([v, l]) => ({ value: v, label: labels[v] || l }));
  return <ChoiceList className={cx('ck-choices--inline', className)} options={options} value={value} onChange={onChange} readOnly={readOnly} correct={correct} lettered={false} label={label} />;
}

// Inline numbered blank for completion tasks (sentence, summary, note, table, form, flow-chart).
// Review: status colours the box; when it is not correct, `correct` prints the accepted answer after it.
export function GapInput({ number, value = '', onChange, readOnly = false, status, correct, label, className, ...props }) {
  return (
    <span className={cx('ck-gap', status && `is-${status}`, className)}>
      <input type="text" autoComplete="off" spellCheck={false} aria-label={label || `Question ${number}`} placeholder={number != null ? String(number) : undefined}
        readOnly={readOnly} value={value} onChange={event => onChange?.(event.target.value)} style={{ '--ck-gap-ch': Math.max(6, value.length + 2) }} {...props} />
      {status && status !== 'correct' && correct && <span className="ck-gap__key">{correct}</span>}
    </span>
  );
}

// Plain text with {{n}} placeholders turned into GapInputs; line breaks are kept.
// values: { [n]: string }, onChange(n, text). Review: readOnly + review: { [n]: { status, correct } }.
export function GapText({ text = '', values = {}, onChange, readOnly = false, review, className }) {
  const parts = text.split(/(\{\{\d+\}\})/g);
  return (
    <div className={cx('ck-gap-text', className)}>
      {parts.map((part, index) => {
        const match = part.match(/^\{\{(\d+)\}\}$/);
        if (!match) return <React.Fragment key={index}>{part}</React.Fragment>;
        const n = Number(match[1]);
        return <GapInput key={index} id={`ielts-q-${n}`} number={n} value={values[n] || ''} onChange={v => onChange?.(n, v)} readOnly={readOnly} status={review?.[n]?.status} correct={review?.[n]?.correct} />;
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
// Review: readOnly + status + correct (the key shown after a wrong or missing answer).
export function MatchingSelect({ number, prompt, options = [], value = '', onChange, readOnly = false, status, correct, placeholder = 'Choose', className }) {
  const id = useId();
  return (
    <div className={cx('ck-match', status && `is-${status}`, className)}>
      {number != null && <span className="ck-qitem__num">{number}</span>}
      <label htmlFor={id} className="ck-match__prompt">{prompt}</label>
      {status && status !== 'correct' && correct && <span className="ck-gap__key">{correct}</span>}
      <select id={id} className="ck-input ck-input--sm ck-match__select" value={value} disabled={readOnly} onChange={event => onChange?.(event.target.value)}>
        <option value="">{placeholder}</option>
        {options.map(option => <option key={option.value} value={option.value}>{option.short ? option.value : `${option.value}  ${option.label}`}</option>)}
      </select>
    </div>
  );
}

// ——— Writing ———

export const countWords = text => (String(text || '').trim().match(/\S+/g) || []).length;

// Plain writing, as in the test: no spell check or autocorrect. Tab indents (Esc, then Tab, leaves the box).
export function EssayBox({ value = '', onChange, minWords, readOnly = false, label = 'Your answer', wordsLabel = 'Words', className, onKeyDown, ...props }) {
  const words = countWords(value);
  const ref = useRef(null);
  const escaped = useRef(false);
  const keyDown = event => {
    onKeyDown?.(event);
    if (event.key === 'Escape') { escaped.current = true; return; }
    const leave = escaped.current;
    escaped.current = false;
    if (event.key !== 'Tab' || event.shiftKey || leave || readOnly || event.defaultPrevented) return;
    event.preventDefault();
    const box = event.currentTarget;
    const { selectionStart: start, selectionEnd: end } = box;
    onChange?.(`${value.slice(0, start)}\t${value.slice(end)}`);
    requestAnimationFrame(() => ref.current?.setSelectionRange(start + 1, start + 1));
  };
  return (
    <div className={cx('ck-essay', className)}>
      <textarea ref={ref} className="ck-essay__input" aria-label={label} value={value} readOnly={readOnly} spellCheck={false} autoCorrect="off" autoCapitalize="off" autoComplete="off" data-gramm="false"
        onChange={event => onChange?.(event.target.value)} onKeyDown={keyDown} {...props} />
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

// Live microphone level as moving bars, so the candidate can see they are being heard. stream: a MediaStream.
export function Waveform({ stream, bars = 28, label = 'Microphone level', className }) {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    const AudioCtx = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!stream || !root || !AudioCtx) return undefined;
    const ctx = new AudioCtx();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    ctx.createMediaStreamSource(stream).connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    const items = [...root.children];
    let frame;
    const draw = () => {
      analyser.getByteFrequencyData(data);
      const step = Math.floor(data.length / 2 / items.length) || 1;
      items.forEach((bar, i) => { bar.style.transform = `scaleY(${Math.max(0.08, data[i * step] / 255)})`; });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(frame); ctx.close().catch(() => {}); };
  }, [stream]);
  return <div ref={ref} className={cx('ck-wave', className)} role="img" aria-label={label}>{Array.from({ length: bars }, (_, i) => <i key={i} />)}</div>;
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

// ——— Review and study ———

const STATUS_TEXT = { correct: 'Correct', wrong: 'Incorrect', skipped: 'Not answered' };
// Under a question in review: status, your answer against the key, and the explanation with Locate.
// onLocate marks the evidence in the passage or transcript; explanation is text or nodes the admin wrote.
export function AnswerReview({ status, given, correct, explanation, onLocate, defaultOpen = false, labels = {}, className }) {
  const t = { ...STATUS_TEXT, yours: 'Your answer', answer: 'Answer', explain: 'Explanation', locate: 'Locate', none: '–', ...labels };
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={cx('ck-answer-review', `is-${status}`, className)}>
      <div className="ck-answer-review__row">
        <span className="ck-answer-review__status">{t[status]}</span>
        {status === 'wrong' && <span><em>{t.yours}</em> {given || t.none}</span>}
        <span><em>{t.answer}</em> <b>{correct}</b></span>
        <span className="ck-answer-review__actions">
          {onLocate && <button type="button" onClick={onLocate}>{t.locate}</button>}
          {explanation && <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{t.explain}</button>}
        </span>
      </div>
      {open && explanation && <div className="ck-answer-review__explain">{explanation}</div>}
    </div>
  );
}

// Top of a Listening or Reading review: band, correct answers, time and each part's score.
// parts: [{ label, correct, total }]; timeSpent in seconds.
export function ResultSummary({ band, raw, total, timeSpent, parts = [], labels = {}, className, children }) {
  const t = { band: 'Band', correct: 'Correct answers', time: 'Time', ...labels };
  return (
    <div className={cx('ck-result-summary', className)}>
      <BandScore band={band} label={t.band} size="lg" />
      <dl className="ck-result-summary__figures">
        {total != null && <div><dt>{t.correct}</dt><dd>{raw}<small> / {total}</small></dd></div>}
        {timeSpent != null && <div><dt>{t.time}</dt><dd>{formatClock(timeSpent)}</dd></div>}
        {parts.map(part => <div key={part.label}><dt>{part.label}</dt><dd>{part.correct}<small> / {part.total}</small></dd></div>)}
      </dl>
      {children}
    </div>
  );
}

// Dashboard profile: one bar per skill on the 0–9 scale with the target marked. skills: [{ key, label, band }].
export function BandProfile({ skills = [], target, overall, labels = {}, className }) {
  const t = { overall: 'Overall', target: 'Target', none: '–', ...labels };
  const pct = band => `${(Math.max(0, Math.min(9, band)) / 9) * 100}%`;
  return (
    <div className={cx('ck-band-profile', className)} style={target != null ? { '--ck-target': pct(target) } : undefined}>
      <div className="ck-band-profile__head">
        {overall != null && <><span>{t.overall}</span><strong>{formatBand(overall)}</strong></>}
        {target != null && <span className="ck-band-profile__target-label">{t.target} {formatBand(target)}</span>}
      </div>
      <ul>
        {skills.map(skill => (
          <li key={skill.key} className={cx(skill.band != null && target != null && skill.band >= target && 'is-met')}>
            <span className="ck-band-profile__label">{skill.label}</span>
            <span className="ck-band-profile__track" aria-hidden="true">{skill.band != null && <i style={{ width: pct(skill.band) }} />}{target != null && <b />}</span>
            <span className="ck-band-profile__value">{skill.band != null ? formatBand(skill.band) : <small>{t.none}</small>}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Accuracy by question type, weakest first. rows: [{ key, label, correct, total }]; onSelect(row) to practise it.
export function TypeAccuracy({ rows = [], onSelect, actionLabel = 'Practise', empty = 'Finish a Reading or Listening test to see this.', className }) {
  const sorted = [...rows].filter(row => row.total).sort((a, b) => a.correct / a.total - b.correct / b.total);
  if (!sorted.length) return <p className={cx('ck-type-accuracy__empty', className)}>{empty}</p>;
  return (
    <ul className={cx('ck-type-accuracy', className)}>
      {sorted.map(row => {
        const rate = Math.round((row.correct / row.total) * 100);
        return (
          <li key={row.key} className={cx(rate < 50 ? 'is-low' : rate < 75 ? 'is-mid' : 'is-high')}>
            <span className="ck-type-accuracy__label">{row.label}</span>
            <span className="ck-type-accuracy__track" aria-hidden="true"><i style={{ width: `${rate}%` }} /></span>
            <span className="ck-type-accuracy__value">{rate}%<small>{row.correct}/{row.total}</small></span>
            {onSelect && <button type="button" onClick={() => onSelect(row)}>{actionLabel}</button>}
          </li>
        );
      })}
    </ul>
  );
}

const CELL_TEXT = { start: 'Start', continue: 'Continue', waiting: 'Grading', reviewed: 'Reviewed', locked: 'Pro', none: '–' };
// Test catalogue as rows: one row per test, one cell per skill. A cell shows its band when done.
// rows: [{ id, title, meta, cells: { [skill]: { state: 'start'|'continue'|'waiting'|'done'|'locked'|'none', band, to } } }]
// renderLink(cell, props) renders the cell as the app's router link; without it the cell is a button calling onOpen(row, skill).
export function PaperGrid({ rows = [], skills = [], renderLink, onOpen, labels = {}, empty = 'No tests yet.', className }) {
  const t = { ...CELL_TEXT, test: 'Test', ...labels };
  if (!rows.length) return <p className="ck-paper-grid__empty">{empty}</p>;
  return (
    <div className={cx('ck-paper-grid', className)} role="table" style={{ '--ck-paper-cols': skills.length }}>
      <div role="row" className="ck-paper-grid__head">
        <span role="columnheader">{t.test}</span>
        {skills.map(skill => <span role="columnheader" key={skill.key}>{skill.label}</span>)}
      </div>
      {rows.map(row => (
        <div role="row" key={row.id} className="ck-paper-grid__row">
          <span role="rowheader" className="ck-paper-grid__title">
            {row.to && renderLink ? renderLink({ to: row.to }, { className: 'ck-paper-grid__title-link', children: row.title }) : <strong>{row.title}</strong>}
            {row.meta && <small>{row.meta}</small>}
          </span>
          {skills.map(skill => {
            const cell = row.cells?.[skill.key] || { state: 'none' };
            const content = cell.state === 'done' ? <><b>{formatBand(cell.band)}</b><small>{t.band || 'Band'}</small></> : t[cell.state];
            const props = { className: cx('ck-paper-grid__cell', `is-${cell.state}`), 'aria-label': `${row.title}, ${skill.label}: ${cell.state === 'done' ? `band ${formatBand(cell.band)}` : t[cell.state]}` };
            if (cell.state === 'none') return <span role="cell" key={skill.key} {...props}>{content}</span>;
            return <span role="cell" key={skill.key}>{renderLink ? renderLink(cell, { ...props, children: content }) : <button type="button" {...props} onClick={() => onOpen?.(row, skill.key)}>{content}</button>}</span>;
          })}
        </div>
      ))}
    </div>
  );
}

// Four IELTS criteria (Writing or Speaking) as 0–9 inputs, or read-only figures. criteria: [[key, label]].
export function CriteriaScores({ criteria = [], value = {}, onChange, readOnly = false, className }) {
  const id = useId();
  return (
    <div className={cx('ck-criteria', readOnly && 'is-readonly', className)}>
      {criteria.map(([key, label]) => (
        <label key={key} htmlFor={`${id}-${key}`} className="ck-criteria__item">
          <span>{label}</span>
          {readOnly ? <strong>{value[key] ?? '–'}</strong> : (
            <select id={`${id}-${key}`} className="ck-input ck-input--sm" value={value[key] ?? ''} onChange={event => onChange?.({ ...value, [key]: event.target.value === '' ? undefined : Number(event.target.value) })}>
              <option value="">–</option>{Array.from({ length: 10 }, (_, b) => <option key={b} value={b}>{b}</option>)}
            </select>
          )}
        </label>
      ))}
    </div>
  );
}
