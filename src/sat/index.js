// SAT layer: Bluebook-style pieces for the digital SAT. Question header (number, Mark for Review, answer
// eliminator), answer options with strike-out, the student-produced response (grid-in), the
// "Question 3 of 27" navigator and the 400–1600 score. The exam frame (shell, timer, passage) is in ../exam.
import React, { useEffect, useRef, useState } from 'react';
import { cx } from '../core/internal.js';
import { QuestionGrid } from '../exam/index.js';

const LETTERS = 'ABCD';

// Number box, Mark for Review and the ABC eliminator switch above each question.
export function SatQuestionHeader({ number, flagged = false, onFlag, eliminating = false, onEliminating, labels = {}, className }) {
  const t = { flag: 'Mark for Review', eliminate: 'Cross out answer choices', ...labels };
  return (
    <div className={cx('ck-sat-qhead', className)}>
      <span className="ck-sat-qhead__num">{number}</span>
      <button type="button" className="ck-sat-qhead__flag" aria-pressed={flagged} onClick={() => onFlag?.(!flagged)}>
        <svg viewBox="0 0 24 24" fill={flagged ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" /></svg>{t.flag}
      </button>
      {onEliminating && (
        <button type="button" className="ck-sat-qhead__abc" aria-pressed={eliminating} aria-label={t.eliminate} title={t.eliminate} onClick={() => onEliminating(!eliminating)}>
          <span>ABC</span>
        </button>
      )}
    </div>
  );
}

// Lettered answer options. eliminated: letters crossed out; with `eliminating` on, each option gets a strike button.
// Review: correct (the key) and readOnly mark the key and a wrong pick.
export function SatAnswerList({ options = [], value, onChange, eliminated = [], onEliminate, eliminating = false, readOnly = false, correct, label, labels = {}, className }) {
  const t = { cross: 'Cross out', undo: 'Undo', ...labels };
  return (
    <div role="radiogroup" aria-label={label} className={cx('ck-sat-answers', readOnly && 'is-readonly', className)}>
      {options.map((option, index) => {
        const letter = option.letter || LETTERS[index];
        const struck = eliminated.includes(option.value);
        const checked = value === option.value;
        const state = correct != null && (correct === option.value ? 'is-key' : checked ? 'is-wrong' : null);
        return (
          <div key={option.value} className={cx('ck-sat-answer', checked && 'is-checked', struck && 'is-struck', state)}>
            <button type="button" role="radio" aria-checked={checked} disabled={readOnly} className="ck-sat-answer__main"
              onClick={() => { if (struck) onEliminate?.(eliminated.filter(v => v !== option.value)); onChange?.(option.value); }}>
              <span className="ck-sat-answer__letter">{letter}</span>
              <span className="ck-sat-answer__label">{option.label}</span>
            </button>
            {eliminating && !readOnly && (
              <button type="button" className="ck-sat-answer__strike" aria-label={`${struck ? t.undo : t.cross} ${letter}`}
                onClick={() => { onEliminate?.(struck ? eliminated.filter(v => v !== option.value) : [...eliminated, option.value]); if (!struck && checked) onChange?.(undefined); }}>
                {struck ? t.undo : <span className="ck-sat-answer__strike-letter">{letter}</span>}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

// Fractions and decimals as typed ("3/4", "-2.5"), shown the way they will be scored.
const preview = text => {
  const match = String(text).match(/^(-?)(\d+)\/(\d+)$/);
  return match ? <span className="ck-sat-frac">{match[1]}<span><sup>{match[2]}</sup><sub>{match[3]}</sub></span></span> : text;
};
const GRID_PATTERN = /^-?(\d*\.?\d*|\d+\/\d*)$/;
// Student-produced response: up to 5 characters (6 with a minus sign), with the Answer Preview under it.
export function SatGridIn({ value = '', onChange, readOnly = false, status, correct, label = 'Your answer', previewLabel = 'Answer Preview', className }) {
  const max = value.startsWith('-') ? 6 : 5;
  return (
    <div className={cx('ck-sat-gridin', status && `is-${status}`, className)}>
      <input type="text" inputMode="decimal" autoComplete="off" aria-label={label} value={value} readOnly={readOnly} maxLength={max}
        onChange={event => { const next = event.target.value.replace(/\s/g, ''); if (GRID_PATTERN.test(next) && next.length <= (next.startsWith('-') ? 6 : 5)) onChange?.(next); }} />
      <div className="ck-sat-gridin__preview"><span>{previewLabel}:</span> <b>{value ? preview(value) : ''}</b></div>
      {status && status !== 'correct' && correct && <div className="ck-sat-gridin__key">{correct}</div>}
    </div>
  );
}

// Bottom-bar "Question 3 of 27" button; opens a grid with Current / Unanswered / For Review and "Go to Review Page".
// items: [{ id, label, answered, flagged }]
export function SatQuestionNavigator({ items = [], currentId, onSelect, onReview, title, labels = {}, className }) {
  const t = { of: 'of', question: 'Question', current: 'Current', unanswered: 'Unanswered', flagged: 'For Review', review: 'Go to Review Page', ...labels };
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const index = Math.max(0, items.findIndex(item => item.id === currentId));
  useEffect(() => {
    if (!open) return undefined;
    const close = event => { if (!root.current?.contains(event.target)) setOpen(false); };
    const key = event => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', key); };
  }, [open]);
  return (
    <div ref={root} className={cx('ck-sat-nav', className)}>
      <button type="button" className="ck-sat-nav__trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
        {t.question} {index + 1} {t.of} {items.length}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d={open ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6'} /></svg>
      </button>
      {open && (
        <div className="ck-sat-nav__panel" role="dialog" aria-label={title || t.question}>
          {title && <strong className="ck-sat-nav__title">{title}</strong>}
          <ul className="ck-sat-nav__legend">
            <li><i className="is-current" />{t.current}</li><li><i className="is-unanswered" />{t.unanswered}</li><li><i className="is-flagged" />{t.flagged}</li>
          </ul>
          <QuestionGrid items={items} currentId={currentId} onSelect={id => { setOpen(false); onSelect?.(id); }} />
          {onReview && <button type="button" className="ck-btn ck-btn--secondary ck-btn--sm ck-sat-nav__review" onClick={() => { setOpen(false); onReview(); }}>{t.review}</button>}
        </div>
      )}
    </div>
  );
}

// Total (400–1600) with the two section scores (200–800).
export function SatScore({ total, readingWriting, math, labels = {}, className }) {
  const t = { total: 'Total score', rw: 'Reading and Writing', math: 'Math', ...labels };
  return (
    <div className={cx('ck-sat-score', className)}>
      <div className="ck-sat-score__total"><span>{t.total}</span><strong>{total ?? '–'}</strong><small>400–1600</small></div>
      <dl>
        <div><dt>{t.rw}</dt><dd>{readingWriting ?? '–'}</dd></div>
        <div><dt>{t.math}</dt><dd>{math ?? '–'}</dd></div>
      </dl>
    </div>
  );
}
