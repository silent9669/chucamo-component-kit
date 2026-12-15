// src/sat/index.js
import React3, { useEffect as useEffect3, useRef as useRef3, useState as useState3 } from "react";

// src/core/internal.js
import React, { useEffect, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var cx = (...parts) => parts.filter(Boolean).join(" ");

// src/exam/index.js
import React2, { useCallback, useEffect as useEffect2, useLayoutEffect, useMemo, useRef as useRef2, useState as useState2 } from "react";
import { Fragment, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function QuestionGrid({ items = [], currentId, onSelect, label = "Questions", className }) {
  return /* @__PURE__ */ jsx2("ol", { className: cx("ck-qgrid", className), "aria-label": label, children: items.map((item) => /* @__PURE__ */ jsx2("li", { children: /* @__PURE__ */ jsx2(
    "button",
    {
      type: "button",
      onClick: () => onSelect == null ? void 0 : onSelect(item.id),
      "aria-current": item.id === currentId ? "step" : void 0,
      className: cx("ck-palette__item", item.answered && "is-answered", item.flagged && "is-flagged", item.status && `is-${item.status}`),
      children: item.label
    }
  ) }, item.id)) });
}

// src/sat/index.js
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var LETTERS = "ABCD";
function SatQuestionHeader({ number, flagged = false, onFlag, eliminating = false, onEliminating, labels = {}, className }) {
  const t = { flag: "Mark for Review", eliminate: "Cross out answer choices", ...labels };
  return /* @__PURE__ */ jsxs3("div", { className: cx("ck-sat-qhead", className), children: [
    /* @__PURE__ */ jsx3("span", { className: "ck-sat-qhead__num", children: number }),
    /* @__PURE__ */ jsxs3("button", { type: "button", className: "ck-sat-qhead__flag", "aria-pressed": flagged, onClick: () => onFlag == null ? void 0 : onFlag(!flagged), children: [
      /* @__PURE__ */ jsx3("svg", { viewBox: "0 0 24 24", fill: flagged ? "currentColor" : "none", stroke: "currentColor", strokeWidth: "2", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsx3("path", { d: "M6 3h12v18l-6-4-6 4z" }) }),
      t.flag
    ] }),
    onEliminating && /* @__PURE__ */ jsx3("button", { type: "button", className: "ck-sat-qhead__abc", "aria-pressed": eliminating, "aria-label": t.eliminate, title: t.eliminate, onClick: () => onEliminating(!eliminating), children: /* @__PURE__ */ jsx3("span", { children: "ABC" }) })
  ] });
}
function SatAnswerList({ options = [], value, onChange, eliminated = [], onEliminate, eliminating = false, readOnly = false, correct, label, labels = {}, className }) {
  const t = { cross: "Cross out", undo: "Undo", ...labels };
  return /* @__PURE__ */ jsx3("div", { role: "radiogroup", "aria-label": label, className: cx("ck-sat-answers", readOnly && "is-readonly", className), children: options.map((option, index) => {
    const letter = option.letter || LETTERS[index];
    const struck = eliminated.includes(option.value);
    const checked = value === option.value;
    const state = correct != null && (correct === option.value ? "is-key" : checked ? "is-wrong" : null);
    return /* @__PURE__ */ jsxs3("div", { className: cx("ck-sat-answer", checked && "is-checked", struck && "is-struck", state), children: [
      /* @__PURE__ */ jsxs3(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": checked,
          disabled: readOnly,
          className: "ck-sat-answer__main",
          onClick: () => {
            if (struck) onEliminate == null ? void 0 : onEliminate(eliminated.filter((v) => v !== option.value));
            onChange == null ? void 0 : onChange(option.value);
          },
          children: [
            /* @__PURE__ */ jsx3("span", { className: "ck-sat-answer__letter", children: letter }),
            /* @__PURE__ */ jsx3("span", { className: "ck-sat-answer__label", children: option.label })
          ]
        }
      ),
      eliminating && !readOnly && /* @__PURE__ */ jsx3(
        "button",
        {
          type: "button",
          className: "ck-sat-answer__strike",
          "aria-label": `${struck ? t.undo : t.cross} ${letter}`,
          onClick: () => {
            onEliminate == null ? void 0 : onEliminate(struck ? eliminated.filter((v) => v !== option.value) : [...eliminated, option.value]);
            if (!struck && checked) onChange == null ? void 0 : onChange(void 0);
          },
          children: struck ? t.undo : /* @__PURE__ */ jsx3("span", { className: "ck-sat-answer__strike-letter", children: letter })
        }
      )
    ] }, option.value);
  }) });
}
var preview = (text) => {
  const match = String(text).match(/^(-?)(\d+)\/(\d+)$/);
  return match ? /* @__PURE__ */ jsxs3("span", { className: "ck-sat-frac", children: [
    match[1],
    /* @__PURE__ */ jsxs3("span", { children: [
      /* @__PURE__ */ jsx3("sup", { children: match[2] }),
      /* @__PURE__ */ jsx3("sub", { children: match[3] })
    ] })
  ] }) : text;
};
var GRID_PATTERN = /^-?(\d*\.?\d*|\d+\/\d*)$/;
function SatGridIn({ value = "", onChange, readOnly = false, status, correct, label = "Your answer", previewLabel = "Answer Preview", className }) {
  const max = value.startsWith("-") ? 6 : 5;
  return /* @__PURE__ */ jsxs3("div", { className: cx("ck-sat-gridin", status && `is-${status}`, className), children: [
    /* @__PURE__ */ jsx3(
      "input",
      {
        type: "text",
        inputMode: "decimal",
        autoComplete: "off",
        "aria-label": label,
        value,
        readOnly,
        maxLength: max,
        onChange: (event) => {
          const next = event.target.value.replace(/\s/g, "");
          if (GRID_PATTERN.test(next) && next.length <= (next.startsWith("-") ? 6 : 5)) onChange == null ? void 0 : onChange(next);
        }
      }
    ),
    /* @__PURE__ */ jsxs3("div", { className: "ck-sat-gridin__preview", children: [
      /* @__PURE__ */ jsxs3("span", { children: [
        previewLabel,
        ":"
      ] }),
      " ",
      /* @__PURE__ */ jsx3("b", { children: value ? preview(value) : "" })
    ] }),
    status && status !== "correct" && correct && /* @__PURE__ */ jsx3("div", { className: "ck-sat-gridin__key", children: correct })
  ] });
}
function SatQuestionNavigator({ items = [], currentId, onSelect, onReview, title, labels = {}, className }) {
  const t = { of: "of", question: "Question", current: "Current", unanswered: "Unanswered", flagged: "For Review", review: "Go to Review Page", ...labels };
  const [open, setOpen] = useState3(false);
  const root = useRef3(null);
  const index = Math.max(0, items.findIndex((item) => item.id === currentId));
  useEffect3(() => {
    if (!open) return void 0;
    const close = (event) => {
      var _a;
      if (!((_a = root.current) == null ? void 0 : _a.contains(event.target))) setOpen(false);
    };
    const key = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return /* @__PURE__ */ jsxs3("div", { ref: root, className: cx("ck-sat-nav", className), children: [
    /* @__PURE__ */ jsxs3("button", { type: "button", className: "ck-sat-nav__trigger", "aria-expanded": open, onClick: () => setOpen(!open), children: [
      t.question,
      " ",
      index + 1,
      " ",
      t.of,
      " ",
      items.length,
      /* @__PURE__ */ jsx3("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", "aria-hidden": "true", children: /* @__PURE__ */ jsx3("path", { d: open ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6" }) })
    ] }),
    open && /* @__PURE__ */ jsxs3("div", { className: "ck-sat-nav__panel", role: "dialog", "aria-label": title || t.question, children: [
      title && /* @__PURE__ */ jsx3("strong", { className: "ck-sat-nav__title", children: title }),
      /* @__PURE__ */ jsxs3("ul", { className: "ck-sat-nav__legend", children: [
        /* @__PURE__ */ jsxs3("li", { children: [
          /* @__PURE__ */ jsx3("i", { className: "is-current" }),
          t.current
        ] }),
        /* @__PURE__ */ jsxs3("li", { children: [
          /* @__PURE__ */ jsx3("i", { className: "is-unanswered" }),
          t.unanswered
        ] }),
        /* @__PURE__ */ jsxs3("li", { children: [
          /* @__PURE__ */ jsx3("i", { className: "is-flagged" }),
          t.flagged
        ] })
      ] }),
      /* @__PURE__ */ jsx3(QuestionGrid, { items, currentId, onSelect: (id) => {
        setOpen(false);
        onSelect == null ? void 0 : onSelect(id);
      } }),
      onReview && /* @__PURE__ */ jsx3("button", { type: "button", className: "ck-btn ck-btn--secondary ck-btn--sm ck-sat-nav__review", onClick: () => {
        setOpen(false);
        onReview();
      }, children: t.review })
    ] })
  ] });
}
function SatScore({ total, readingWriting, math, labels = {}, className }) {
  const t = { total: "Total score", rw: "Reading and Writing", math: "Math", ...labels };
  return /* @__PURE__ */ jsxs3("div", { className: cx("ck-sat-score", className), children: [
    /* @__PURE__ */ jsxs3("div", { className: "ck-sat-score__total", children: [
      /* @__PURE__ */ jsx3("span", { children: t.total }),
      /* @__PURE__ */ jsx3("strong", { children: total != null ? total : "\u2013" }),
      /* @__PURE__ */ jsx3("small", { children: "400\u20131600" })
    ] }),
    /* @__PURE__ */ jsxs3("dl", { children: [
      /* @__PURE__ */ jsxs3("div", { children: [
        /* @__PURE__ */ jsx3("dt", { children: t.rw }),
        /* @__PURE__ */ jsx3("dd", { children: readingWriting != null ? readingWriting : "\u2013" })
      ] }),
      /* @__PURE__ */ jsxs3("div", { children: [
        /* @__PURE__ */ jsx3("dt", { children: t.math }),
        /* @__PURE__ */ jsx3("dd", { children: math != null ? math : "\u2013" })
      ] })
    ] })
  ] });
}
export {
  SatAnswerList,
  SatGridIn,
  SatQuestionHeader,
  SatQuestionNavigator,
  SatScore
};
