var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/sat/index.js
var index_exports = {};
__export(index_exports, {
  SatAnswerList: () => SatAnswerList,
  SatGridIn: () => SatGridIn,
  SatQuestionHeader: () => SatQuestionHeader,
  SatQuestionNavigator: () => SatQuestionNavigator,
  SatScore: () => SatScore
});
module.exports = __toCommonJS(index_exports);
var import_react3 = __toESM(require("react"), 1);

// src/core/internal.js
var import_react = __toESM(require("react"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
var cx = (...parts) => parts.filter(Boolean).join(" ");

// src/exam/index.js
var import_react2 = __toESM(require("react"), 1);
var import_jsx_runtime2 = require("react/jsx-runtime");
function QuestionGrid({ items = [], currentId, onSelect, label = "Questions", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { className: cx("ck-qgrid", className), "aria-label": label, children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
var import_jsx_runtime3 = require("react/jsx-runtime");
var LETTERS = "ABCD";
function SatQuestionHeader({ number, flagged = false, onFlag, eliminating = false, onEliminating, labels = {}, className }) {
  const t = { flag: "Mark for Review", eliminate: "Cross out answer choices", ...labels };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cx("ck-sat-qhead", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ck-sat-qhead__num", children: number }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "ck-sat-qhead__flag", "aria-pressed": flagged, onClick: () => onFlag == null ? void 0 : onFlag(!flagged), children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 24 24", fill: flagged ? "currentColor" : "none", stroke: "currentColor", strokeWidth: "2", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M6 3h12v18l-6-4-6 4z" }) }),
      t.flag
    ] }),
    onEliminating && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "ck-sat-qhead__abc", "aria-pressed": eliminating, "aria-label": t.eliminate, title: t.eliminate, onClick: () => onEliminating(!eliminating), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "ABC" }) })
  ] });
}
function SatAnswerList({ options = [], value, onChange, eliminated = [], onEliminate, eliminating = false, readOnly = false, correct, label, labels = {}, className }) {
  const t = { cross: "Cross out", undo: "Undo", ...labels };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { role: "radiogroup", "aria-label": label, className: cx("ck-sat-answers", readOnly && "is-readonly", className), children: options.map((option, index) => {
    const letter = option.letter || LETTERS[index];
    const struck = eliminated.includes(option.value);
    const checked = value === option.value;
    const state = correct != null && (correct === option.value ? "is-key" : checked ? "is-wrong" : null);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cx("ck-sat-answer", checked && "is-checked", struck && "is-struck", state), children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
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
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ck-sat-answer__letter", children: letter }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ck-sat-answer__label", children: option.label })
          ]
        }
      ),
      eliminating && !readOnly && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          type: "button",
          className: "ck-sat-answer__strike",
          "aria-label": `${struck ? t.undo : t.cross} ${letter}`,
          onClick: () => {
            onEliminate == null ? void 0 : onEliminate(struck ? eliminated.filter((v) => v !== option.value) : [...eliminated, option.value]);
            if (!struck && checked) onChange == null ? void 0 : onChange(void 0);
          },
          children: struck ? t.undo : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ck-sat-answer__strike-letter", children: letter })
        }
      )
    ] }, option.value);
  }) });
}
var preview = (text) => {
  const match = String(text).match(/^(-?)(\d+)\/(\d+)$/);
  return match ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "ck-sat-frac", children: [
    match[1],
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("sup", { children: match[2] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("sub", { children: match[3] })
    ] })
  ] }) : text;
};
var GRID_PATTERN = /^-?(\d*\.?\d*|\d+\/\d*)$/;
function SatGridIn({ value = "", onChange, readOnly = false, status, correct, label = "Your answer", previewLabel = "Answer Preview", className }) {
  const max = value.startsWith("-") ? 6 : 5;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cx("ck-sat-gridin", status && `is-${status}`, className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ck-sat-gridin__preview", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
        previewLabel,
        ":"
      ] }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: value ? preview(value) : "" })
    ] }),
    status && status !== "correct" && correct && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "ck-sat-gridin__key", children: correct })
  ] });
}
function SatQuestionNavigator({ items = [], currentId, onSelect, onReview, title, labels = {}, className }) {
  const t = { of: "of", question: "Question", current: "Current", unanswered: "Unanswered", flagged: "For Review", review: "Go to Review Page", ...labels };
  const [open, setOpen] = (0, import_react3.useState)(false);
  const root = (0, import_react3.useRef)(null);
  const index = Math.max(0, items.findIndex((item) => item.id === currentId));
  (0, import_react3.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { ref: root, className: cx("ck-sat-nav", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "ck-sat-nav__trigger", "aria-expanded": open, onClick: () => setOpen(!open), children: [
      t.question,
      " ",
      index + 1,
      " ",
      t.of,
      " ",
      items.length,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: open ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6" }) })
    ] }),
    open && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ck-sat-nav__panel", role: "dialog", "aria-label": title || t.question, children: [
      title && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { className: "ck-sat-nav__title", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("ul", { className: "ck-sat-nav__legend", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { className: "is-current" }),
          t.current
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { className: "is-unanswered" }),
          t.unanswered
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { className: "is-flagged" }),
          t.flagged
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(QuestionGrid, { items, currentId, onSelect: (id) => {
        setOpen(false);
        onSelect == null ? void 0 : onSelect(id);
      } }),
      onReview && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "ck-btn ck-btn--secondary ck-btn--sm ck-sat-nav__review", onClick: () => {
        setOpen(false);
        onReview();
      }, children: t.review })
    ] })
  ] });
}
function SatScore({ total, readingWriting, math, labels = {}, className }) {
  const t = { total: "Total score", rw: "Reading and Writing", math: "Math", ...labels };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cx("ck-sat-score", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ck-sat-score__total", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t.total }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: total != null ? total : "\u2013" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("small", { children: "400\u20131600" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("dl", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dt", { children: t.rw }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dd", { children: readingWriting != null ? readingWriting : "\u2013" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dt", { children: t.math }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dd", { children: math != null ? math : "\u2013" })
      ] })
    ] })
  ] });
}
