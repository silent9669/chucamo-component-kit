// src/ielts/index.js
import React3, { useCallback as useCallback2, useEffect as useEffect3, useId, useRef as useRef3, useState as useState3 } from "react";

// src/core/internal.js
import React, { useEffect, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var cx = (...parts) => parts.filter(Boolean).join(" ");

// src/exam/index.js
import React2, { useCallback, useEffect as useEffect2, useLayoutEffect, useMemo, useRef as useRef2, useState as useState2 } from "react";
import { Fragment, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor(s % 3600 / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}

// src/ielts/index.js
import { Fragment as Fragment2, jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function ChoiceList({ options = [], value, onChange, multiple = false, max, lettered = true, readOnly = false, correct, label, name, className }) {
  const autoName = useId();
  const selected = multiple ? Array.isArray(value) ? value : [] : value;
  const keys = correct == null ? null : [].concat(correct);
  const full = multiple && max != null && selected.length >= max;
  const toggle = (optionValue) => {
    if (readOnly) return void 0;
    if (!multiple) return onChange == null ? void 0 : onChange(optionValue);
    return onChange == null ? void 0 : onChange(selected.includes(optionValue) ? selected.filter((v) => v !== optionValue) : [...selected, optionValue]);
  };
  return /* @__PURE__ */ jsx3("div", { role: multiple ? "group" : "radiogroup", "aria-label": label, className: cx("ck-choices", readOnly && "is-readonly", className), children: options.map((option, index) => {
    const checked = multiple ? selected.includes(option.value) : selected === option.value;
    const isKey = keys == null ? void 0 : keys.includes(option.value);
    const state = keys && (isKey ? "is-key" : checked ? "is-wrong" : null);
    return /* @__PURE__ */ jsxs3("label", { className: cx("ck-choice", checked && "is-checked", state), children: [
      /* @__PURE__ */ jsx3(
        "input",
        {
          type: multiple ? "checkbox" : "radio",
          name: name || autoName,
          checked,
          readOnly,
          disabled: readOnly ? !checked && !isKey : !checked && full,
          onChange: () => toggle(option.value)
        }
      ),
      /* @__PURE__ */ jsx3("span", { className: cx("ck-choice__mark", multiple && "is-box"), "aria-hidden": "true" }),
      lettered && /* @__PURE__ */ jsx3("span", { className: "ck-choice__letter", children: option.letter || LETTERS[index] }),
      /* @__PURE__ */ jsx3("span", { className: "ck-choice__label", children: option.label })
    ] }, option.value);
  }) });
}
var JUDGEMENTS = {
  tfng: [["TRUE", "True"], ["FALSE", "False"], ["NOT GIVEN", "Not given"]],
  ynng: [["YES", "Yes"], ["NO", "No"], ["NOT GIVEN", "Not given"]]
};
function JudgementChoice({ kind = "tfng", value, onChange, readOnly, correct, label, labels = {}, className }) {
  const options = JUDGEMENTS[kind].map(([v, l]) => ({ value: v, label: labels[v] || l }));
  return /* @__PURE__ */ jsx3(ChoiceList, { className: cx("ck-choices--inline", className), options, value, onChange, readOnly, correct, lettered: false, label });
}
function GapInput({ number, value = "", onChange, readOnly = false, status, correct, label, className, ...props }) {
  return /* @__PURE__ */ jsxs3("span", { className: cx("ck-gap", status && `is-${status}`, className), children: [
    /* @__PURE__ */ jsx3(
      "input",
      {
        type: "text",
        autoComplete: "off",
        spellCheck: false,
        "aria-label": label || `Question ${number}`,
        placeholder: number != null ? String(number) : void 0,
        readOnly,
        value,
        onChange: (event) => onChange == null ? void 0 : onChange(event.target.value),
        style: { "--ck-gap-ch": Math.max(6, value.length + 2) },
        ...props
      }
    ),
    status && status !== "correct" && correct && /* @__PURE__ */ jsx3("span", { className: "ck-gap__key", children: correct })
  ] });
}
function GapText({ text = "", values = {}, onChange, readOnly = false, review, className }) {
  const parts = text.split(/(\{\{\d+\}\})/g);
  return /* @__PURE__ */ jsx3("div", { className: cx("ck-gap-text", className), children: parts.map((part, index) => {
    var _a, _b;
    const match = part.match(/^\{\{(\d+)\}\}$/);
    if (!match) return /* @__PURE__ */ jsx3(React3.Fragment, { children: part }, index);
    const n = Number(match[1]);
    return /* @__PURE__ */ jsx3(GapInput, { id: `ielts-q-${n}`, number: n, value: values[n] || "", onChange: (v) => onChange == null ? void 0 : onChange(n, v), readOnly, status: (_a = review == null ? void 0 : review[n]) == null ? void 0 : _a.status, correct: (_b = review == null ? void 0 : review[n]) == null ? void 0 : _b.correct }, index);
  }) });
}
function OptionBank({ title, options = [], className }) {
  return /* @__PURE__ */ jsxs3("div", { className: cx("ck-option-bank", className), children: [
    title && /* @__PURE__ */ jsx3("h4", { children: title }),
    /* @__PURE__ */ jsx3("dl", { children: options.map((option) => /* @__PURE__ */ jsxs3("div", { children: [
      /* @__PURE__ */ jsx3("dt", { children: option.value }),
      /* @__PURE__ */ jsx3("dd", { children: option.label })
    ] }, option.value)) })
  ] });
}
function MatchingSelect({ number, prompt, options = [], value = "", onChange, readOnly = false, status, correct, placeholder = "Choose", className }) {
  const id = useId();
  return /* @__PURE__ */ jsxs3("div", { className: cx("ck-match", status && `is-${status}`, className), children: [
    number != null && /* @__PURE__ */ jsx3("span", { className: "ck-qitem__num", children: number }),
    /* @__PURE__ */ jsx3("label", { htmlFor: id, className: "ck-match__prompt", children: prompt }),
    status && status !== "correct" && correct && /* @__PURE__ */ jsx3("span", { className: "ck-gap__key", children: correct }),
    /* @__PURE__ */ jsxs3("select", { id, className: "ck-input ck-input--sm ck-match__select", value, disabled: readOnly, onChange: (event) => onChange == null ? void 0 : onChange(event.target.value), children: [
      /* @__PURE__ */ jsx3("option", { value: "", children: placeholder }),
      options.map((option) => /* @__PURE__ */ jsx3("option", { value: option.value, children: option.short ? option.value : `${option.value}  ${option.label}` }, option.value))
    ] })
  ] });
}
var countWords = (text) => (String(text || "").trim().match(/\S+/g) || []).length;
function EssayBox({ value = "", onChange, minWords, readOnly = false, label = "Your answer", wordsLabel = "Words", className, onKeyDown, ...props }) {
  const words = countWords(value);
  const ref = useRef3(null);
  const escaped = useRef3(false);
  const keyDown = (event) => {
    onKeyDown == null ? void 0 : onKeyDown(event);
    if (event.key === "Escape") {
      escaped.current = true;
      return;
    }
    const leave = escaped.current;
    escaped.current = false;
    if (event.key !== "Tab" || event.shiftKey || leave || readOnly || event.defaultPrevented) return;
    event.preventDefault();
    const box = event.currentTarget;
    const { selectionStart: start, selectionEnd: end } = box;
    onChange == null ? void 0 : onChange(`${value.slice(0, start)}	${value.slice(end)}`);
    requestAnimationFrame(() => {
      var _a;
      return (_a = ref.current) == null ? void 0 : _a.setSelectionRange(start + 1, start + 1);
    });
  };
  return /* @__PURE__ */ jsxs3("div", { className: cx("ck-essay", className), children: [
    /* @__PURE__ */ jsx3(
      "textarea",
      {
        ref,
        className: "ck-essay__input",
        "aria-label": label,
        value,
        readOnly,
        spellCheck: false,
        autoCorrect: "off",
        autoCapitalize: "off",
        autoComplete: "off",
        "data-gramm": "false",
        onChange: (event) => onChange == null ? void 0 : onChange(event.target.value),
        onKeyDown: keyDown,
        ...props
      }
    ),
    /* @__PURE__ */ jsxs3("div", { className: cx("ck-essay__count", minWords && words < minWords && "is-short"), "aria-live": "polite", children: [
      wordsLabel,
      ": ",
      words,
      minWords ? ` / ${minWords}` : ""
    ] })
  ] });
}
function SpeakingRecorder({ prepSeconds = 0, maxSeconds = 120, allowRetry = false, onComplete, labels = {}, className }) {
  const t = { start: "Start", prep: "Preparation", recording: "Recording", stop: "Stop", retry: "Record again", denied: "Microphone access is blocked.", ...labels };
  const [phase, setPhase] = useState3("idle");
  const [left, setLeft] = useState3(0);
  const [url, setUrl] = useState3("");
  const recorderRef = useRef3(null);
  const startedRef = useRef3(0);
  const streamRef = useRef3(null);
  useEffect3(() => () => {
    var _a;
    return (_a = streamRef.current) == null ? void 0 : _a.getTracks().forEach((track) => track.stop());
  }, []);
  useEffect3(() => () => {
    if (url) URL.revokeObjectURL(url);
  }, [url]);
  const record = useCallback2(async () => {
    try {
      const stream = streamRef.current || await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const chunks = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (event) => event.data.size && chunks.push(event.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        const seconds = Math.round((Date.now() - startedRef.current) / 1e3);
        setUrl(URL.createObjectURL(blob));
        setPhase("done");
        onComplete == null ? void 0 : onComplete(blob, seconds);
      };
      recorderRef.current = recorder;
      startedRef.current = Date.now();
      recorder.start();
      setLeft(maxSeconds);
      setPhase("recording");
    } catch {
      setPhase("denied");
    }
  }, [maxSeconds, onComplete]);
  const stop = useCallback2(() => {
    var _a;
    if (((_a = recorderRef.current) == null ? void 0 : _a.state) === "recording") recorderRef.current.stop();
  }, []);
  useEffect3(() => {
    if (phase !== "prep" && phase !== "recording") return void 0;
    if (left <= 0) {
      if (phase === "prep") record();
      else stop();
      return void 0;
    }
    const timer = setTimeout(() => setLeft((value) => value - 1), 1e3);
    return () => clearTimeout(timer);
  }, [phase, left, record, stop]);
  const begin = () => {
    setUrl("");
    if (prepSeconds > 0) {
      setLeft(prepSeconds);
      setPhase("prep");
    } else record();
  };
  return /* @__PURE__ */ jsxs3("div", { className: cx("ck-recorder", `is-${phase}`, className), children: [
    phase === "idle" && /* @__PURE__ */ jsx3("button", { type: "button", className: "ck-btn ck-btn--primary", onClick: begin, children: t.start }),
    phase === "prep" && /* @__PURE__ */ jsxs3("div", { className: "ck-recorder__status", children: [
      /* @__PURE__ */ jsx3("span", { children: t.prep }),
      /* @__PURE__ */ jsx3("strong", { role: "timer", children: formatClock(left) })
    ] }),
    phase === "recording" && /* @__PURE__ */ jsxs3("div", { className: "ck-recorder__status", children: [
      /* @__PURE__ */ jsx3("span", { className: "ck-recorder__dot", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx3("span", { children: t.recording }),
      /* @__PURE__ */ jsx3("strong", { role: "timer", children: formatClock(left) }),
      /* @__PURE__ */ jsx3("button", { type: "button", className: "ck-btn ck-btn--secondary ck-btn--sm", onClick: stop, children: t.stop })
    ] }),
    phase === "done" && /* @__PURE__ */ jsxs3("div", { className: "ck-recorder__status", children: [
      url && /* @__PURE__ */ jsx3("audio", { controls: true, src: url }),
      allowRetry && /* @__PURE__ */ jsx3("button", { type: "button", className: "ck-btn ck-btn--ghost ck-btn--sm", onClick: begin, children: t.retry })
    ] }),
    phase === "denied" && /* @__PURE__ */ jsx3("p", { className: "ck-recorder__error", role: "alert", children: t.denied })
  ] });
}
function Waveform({ stream, bars = 28, label = "Microphone level", className }) {
  const ref = useRef3(null);
  useEffect3(() => {
    const root = ref.current;
    const AudioCtx = typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext);
    if (!stream || !root || !AudioCtx) return void 0;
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
      items.forEach((bar, i) => {
        bar.style.transform = `scaleY(${Math.max(0.08, data[i * step] / 255)})`;
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(frame);
      ctx.close().catch(() => {
      });
    };
  }, [stream]);
  return /* @__PURE__ */ jsx3("div", { ref, className: cx("ck-wave", className), role: "img", "aria-label": label, children: Array.from({ length: bars }, (_, i) => /* @__PURE__ */ jsx3("i", {}, i)) });
}
var formatBand = (band) => band == null || Number.isNaN(Number(band)) ? "\u2013" : Number(band).toFixed(Number(band) % 1 ? 1 : 0);
function BandScore({ band, label, size = "md", className }) {
  return /* @__PURE__ */ jsxs3("div", { className: cx("ck-band", `ck-band--${size}`, className), children: [
    /* @__PURE__ */ jsx3("strong", { children: formatBand(band) }),
    label && /* @__PURE__ */ jsx3("span", { children: label })
  ] });
}
var STATUS_TEXT = { correct: "Correct", wrong: "Incorrect", skipped: "Not answered" };
function AnswerReview({ status, given, correct, explanation, onLocate, defaultOpen = false, labels = {}, className }) {
  const t = { ...STATUS_TEXT, yours: "Your answer", answer: "Answer", explain: "Explanation", locate: "Locate", none: "\u2013", ...labels };
  const [open, setOpen] = useState3(defaultOpen);
  return /* @__PURE__ */ jsxs3("div", { className: cx("ck-answer-review", `is-${status}`, className), children: [
    /* @__PURE__ */ jsxs3("div", { className: "ck-answer-review__row", children: [
      /* @__PURE__ */ jsx3("span", { className: "ck-answer-review__status", children: t[status] }),
      status === "wrong" && /* @__PURE__ */ jsxs3("span", { children: [
        /* @__PURE__ */ jsx3("em", { children: t.yours }),
        " ",
        given || t.none
      ] }),
      /* @__PURE__ */ jsxs3("span", { children: [
        /* @__PURE__ */ jsx3("em", { children: t.answer }),
        " ",
        /* @__PURE__ */ jsx3("b", { children: correct })
      ] }),
      /* @__PURE__ */ jsxs3("span", { className: "ck-answer-review__actions", children: [
        onLocate && /* @__PURE__ */ jsx3("button", { type: "button", onClick: onLocate, children: t.locate }),
        explanation && /* @__PURE__ */ jsx3("button", { type: "button", "aria-expanded": open, onClick: () => setOpen(!open), children: t.explain })
      ] })
    ] }),
    open && explanation && /* @__PURE__ */ jsx3("div", { className: "ck-answer-review__explain", children: explanation })
  ] });
}
function ResultSummary({ band, raw, total, timeSpent, parts = [], labels = {}, className, children }) {
  const t = { band: "Band", correct: "Correct answers", time: "Time", ...labels };
  return /* @__PURE__ */ jsxs3("div", { className: cx("ck-result-summary", className), children: [
    /* @__PURE__ */ jsx3(BandScore, { band, label: t.band, size: "lg" }),
    /* @__PURE__ */ jsxs3("dl", { className: "ck-result-summary__figures", children: [
      total != null && /* @__PURE__ */ jsxs3("div", { children: [
        /* @__PURE__ */ jsx3("dt", { children: t.correct }),
        /* @__PURE__ */ jsxs3("dd", { children: [
          raw,
          /* @__PURE__ */ jsxs3("small", { children: [
            " / ",
            total
          ] })
        ] })
      ] }),
      timeSpent != null && /* @__PURE__ */ jsxs3("div", { children: [
        /* @__PURE__ */ jsx3("dt", { children: t.time }),
        /* @__PURE__ */ jsx3("dd", { children: formatClock(timeSpent) })
      ] }),
      parts.map((part) => /* @__PURE__ */ jsxs3("div", { children: [
        /* @__PURE__ */ jsx3("dt", { children: part.label }),
        /* @__PURE__ */ jsxs3("dd", { children: [
          part.correct,
          /* @__PURE__ */ jsxs3("small", { children: [
            " / ",
            part.total
          ] })
        ] })
      ] }, part.label))
    ] }),
    children
  ] });
}
function BandProfile({ skills = [], target, overall, labels = {}, className }) {
  const t = { overall: "Overall", target: "Target", none: "\u2013", ...labels };
  const pct = (band) => `${Math.max(0, Math.min(9, band)) / 9 * 100}%`;
  return /* @__PURE__ */ jsxs3("div", { className: cx("ck-band-profile", className), style: target != null ? { "--ck-target": pct(target) } : void 0, children: [
    /* @__PURE__ */ jsxs3("div", { className: "ck-band-profile__head", children: [
      overall != null && /* @__PURE__ */ jsxs3(Fragment2, { children: [
        /* @__PURE__ */ jsx3("span", { children: t.overall }),
        /* @__PURE__ */ jsx3("strong", { children: formatBand(overall) })
      ] }),
      target != null && /* @__PURE__ */ jsxs3("span", { className: "ck-band-profile__target-label", children: [
        t.target,
        " ",
        formatBand(target)
      ] })
    ] }),
    /* @__PURE__ */ jsx3("ul", { children: skills.map((skill) => /* @__PURE__ */ jsxs3("li", { className: cx(skill.band != null && target != null && skill.band >= target && "is-met"), children: [
      /* @__PURE__ */ jsx3("span", { className: "ck-band-profile__label", children: skill.label }),
      /* @__PURE__ */ jsxs3("span", { className: "ck-band-profile__track", "aria-hidden": "true", children: [
        skill.band != null && /* @__PURE__ */ jsx3("i", { style: { width: pct(skill.band) } }),
        target != null && /* @__PURE__ */ jsx3("b", {})
      ] }),
      /* @__PURE__ */ jsx3("span", { className: "ck-band-profile__value", children: skill.band != null ? formatBand(skill.band) : /* @__PURE__ */ jsx3("small", { children: t.none }) })
    ] }, skill.key)) })
  ] });
}
function TypeAccuracy({ rows = [], onSelect, actionLabel = "Practise", empty = "Finish a Reading or Listening test to see this.", className }) {
  const sorted = [...rows].filter((row) => row.total).sort((a, b) => a.correct / a.total - b.correct / b.total);
  if (!sorted.length) return /* @__PURE__ */ jsx3("p", { className: cx("ck-type-accuracy__empty", className), children: empty });
  return /* @__PURE__ */ jsx3("ul", { className: cx("ck-type-accuracy", className), children: sorted.map((row) => {
    const rate = Math.round(row.correct / row.total * 100);
    return /* @__PURE__ */ jsxs3("li", { className: cx(rate < 50 ? "is-low" : rate < 75 ? "is-mid" : "is-high"), children: [
      /* @__PURE__ */ jsx3("span", { className: "ck-type-accuracy__label", children: row.label }),
      /* @__PURE__ */ jsx3("span", { className: "ck-type-accuracy__track", "aria-hidden": "true", children: /* @__PURE__ */ jsx3("i", { style: { width: `${rate}%` } }) }),
      /* @__PURE__ */ jsxs3("span", { className: "ck-type-accuracy__value", children: [
        rate,
        "%",
        /* @__PURE__ */ jsxs3("small", { children: [
          row.correct,
          "/",
          row.total
        ] })
      ] }),
      onSelect && /* @__PURE__ */ jsx3("button", { type: "button", onClick: () => onSelect(row), children: actionLabel })
    ] }, row.key);
  }) });
}
var CELL_TEXT = { start: "Start", continue: "Continue", waiting: "Grading", reviewed: "Reviewed", locked: "Pro", none: "\u2013" };
function PaperGrid({ rows = [], skills = [], renderLink, onOpen, labels = {}, empty = "No tests yet.", className }) {
  const t = { ...CELL_TEXT, test: "Test", ...labels };
  if (!rows.length) return /* @__PURE__ */ jsx3("p", { className: "ck-paper-grid__empty", children: empty });
  return /* @__PURE__ */ jsxs3("div", { className: cx("ck-paper-grid", className), role: "table", style: { "--ck-paper-cols": skills.length }, children: [
    /* @__PURE__ */ jsxs3("div", { role: "row", className: "ck-paper-grid__head", children: [
      /* @__PURE__ */ jsx3("span", { role: "columnheader", children: t.test }),
      skills.map((skill) => /* @__PURE__ */ jsx3("span", { role: "columnheader", children: skill.label }, skill.key))
    ] }),
    rows.map((row) => /* @__PURE__ */ jsxs3("div", { role: "row", className: "ck-paper-grid__row", children: [
      /* @__PURE__ */ jsxs3("span", { role: "rowheader", className: "ck-paper-grid__title", children: [
        row.to && renderLink ? renderLink({ to: row.to }, { className: "ck-paper-grid__title-link", children: row.title }) : /* @__PURE__ */ jsx3("strong", { children: row.title }),
        row.meta && /* @__PURE__ */ jsx3("small", { children: row.meta })
      ] }),
      skills.map((skill) => {
        var _a;
        const cell = ((_a = row.cells) == null ? void 0 : _a[skill.key]) || { state: "none" };
        const content = cell.state === "done" ? /* @__PURE__ */ jsxs3(Fragment2, { children: [
          /* @__PURE__ */ jsx3("b", { children: formatBand(cell.band) }),
          /* @__PURE__ */ jsx3("small", { children: t.band || "Band" })
        ] }) : t[cell.state];
        const props = { className: cx("ck-paper-grid__cell", `is-${cell.state}`), "aria-label": `${row.title}, ${skill.label}: ${cell.state === "done" ? `band ${formatBand(cell.band)}` : t[cell.state]}` };
        if (cell.state === "none") return /* @__PURE__ */ jsx3("span", { role: "cell", ...props, children: content }, skill.key);
        return /* @__PURE__ */ jsx3("span", { role: "cell", children: renderLink ? renderLink(cell, { ...props, children: content }) : /* @__PURE__ */ jsx3("button", { type: "button", ...props, onClick: () => onOpen == null ? void 0 : onOpen(row, skill.key), children: content }) }, skill.key);
      })
    ] }, row.id))
  ] });
}
function CriteriaScores({ criteria = [], value = {}, onChange, readOnly = false, className }) {
  const id = useId();
  return /* @__PURE__ */ jsx3("div", { className: cx("ck-criteria", readOnly && "is-readonly", className), children: criteria.map(([key, label]) => {
    var _a, _b;
    return /* @__PURE__ */ jsxs3("label", { htmlFor: `${id}-${key}`, className: "ck-criteria__item", children: [
      /* @__PURE__ */ jsx3("span", { children: label }),
      readOnly ? /* @__PURE__ */ jsx3("strong", { children: (_a = value[key]) != null ? _a : "\u2013" }) : /* @__PURE__ */ jsxs3("select", { id: `${id}-${key}`, className: "ck-input ck-input--sm", value: (_b = value[key]) != null ? _b : "", onChange: (event) => onChange == null ? void 0 : onChange({ ...value, [key]: event.target.value === "" ? void 0 : Number(event.target.value) }), children: [
        /* @__PURE__ */ jsx3("option", { value: "", children: "\u2013" }),
        Array.from({ length: 10 }, (_, b) => /* @__PURE__ */ jsx3("option", { value: b, children: b }, b))
      ] })
    ] }, key);
  }) });
}
export {
  AnswerReview,
  BandProfile,
  BandScore,
  ChoiceList,
  CriteriaScores,
  EssayBox,
  GapInput,
  GapText,
  JudgementChoice,
  MatchingSelect,
  OptionBank,
  PaperGrid,
  ResultSummary,
  SpeakingRecorder,
  TypeAccuracy,
  Waveform,
  countWords,
  formatBand
};
