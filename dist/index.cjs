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

// src/index.js
var index_exports = {};
__export(index_exports, {
  Accordion: () => Accordion,
  Alert: () => Alert,
  AnimatedNumber: () => AnimatedNumber,
  AudioPlayer: () => AudioPlayer,
  Avatar: () => Avatar,
  BackLink: () => BackLink,
  Badge: () => Badge,
  BandScore: () => BandScore,
  Breadcrumbs: () => Breadcrumbs,
  Button: () => Button,
  Calendar: () => Calendar,
  Card: () => Card,
  Checkbox: () => Checkbox,
  Chip: () => Chip,
  ChoiceList: () => ChoiceList,
  CopyBlock: () => CopyBlock,
  DatePicker: () => DatePicker,
  DateRangePicker: () => DateRangePicker,
  DateTimePicker: () => DateTimePicker,
  Dialog: () => Dialog,
  Divider: () => Divider,
  EmptyState: () => EmptyState,
  EssayBox: () => EssayBox,
  ExamHeader: () => ExamHeader,
  ExamShell: () => ExamShell,
  ExamTimer: () => ExamTimer,
  Field: () => Field,
  FileDrop: () => FileDrop,
  FilterSelect: () => FilterSelect,
  GapInput: () => GapInput,
  GapText: () => GapText,
  IconButton: () => IconButton,
  IconTile: () => IconTile,
  IndeterminateBar: () => IndeterminateBar,
  Input: () => Input,
  JudgementChoice: () => JudgementChoice,
  Kbd: () => Kbd,
  LoadingDots: () => LoadingDots,
  MatchingSelect: () => MatchingSelect,
  Menu: () => Menu,
  OptionBank: () => OptionBank,
  PRODUCTS: () => PRODUCTS,
  Page: () => Page,
  PageHeader: () => PageHeader,
  PageLoader: () => PageLoader,
  Pagination: () => Pagination,
  PartBanner: () => PartBanner,
  PassagePane: () => PassagePane,
  PlanCard: () => PlanCard,
  ProductSwitch: () => ProductSwitch,
  Progress: () => Progress,
  QuestionGrid: () => QuestionGrid,
  QuestionGroup: () => QuestionGroup,
  QuestionItem: () => QuestionItem,
  QuestionPalette: () => QuestionPalette,
  RadioGroup: () => RadioGroup,
  Rating: () => Rating,
  Reveal: () => Reveal,
  ReviewToggle: () => ReviewToggle,
  Ring: () => Ring,
  SearchField: () => SearchField,
  Section: () => Section,
  Segmented: () => Segmented,
  Select: () => Select,
  SelectionBar: () => SelectionBar,
  Skeleton: () => Skeleton,
  SkeletonCard: () => SkeletonCard,
  SkeletonText: () => SkeletonText,
  SlideOver: () => SlideOver,
  SpeakingRecorder: () => SpeakingRecorder,
  Spinner: () => Spinner,
  SplitPane: () => SplitPane,
  Stat: () => Stat,
  Steps: () => Steps,
  Switch: () => Switch,
  Table: () => Table,
  Textarea: () => Textarea,
  ThemeSwitch: () => ThemeSwitch,
  Toaster: () => Toaster,
  Toolbar: () => Toolbar,
  Tooltip: () => Tooltip,
  applyProduct: () => applyProduct,
  applyTheme: () => applyTheme,
  burst: () => burst,
  countWords: () => countWords,
  formatBand: () => formatBand,
  formatClock: () => formatClock,
  getThemePreference: () => getThemePreference,
  resolveTheme: () => resolveTheme,
  toISODate: () => toISODate,
  toast: () => toast,
  useCountdown: () => useCountdown,
  useTheme: () => useTheme
});
module.exports = __toCommonJS(index_exports);
var import_react2 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");

// src/exam.js
var import_react = __toESM(require("react"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
var cx = (...parts) => parts.filter(Boolean).join(" ");
var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor(s % 3600 / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}
function useCountdown(endsAt, onExpire) {
  const [now, setNow] = (0, import_react.useState)(() => Date.now());
  const expireRef = (0, import_react.useRef)(onExpire);
  const firedRef = (0, import_react.useRef)(false);
  expireRef.current = onExpire;
  (0, import_react.useEffect)(() => {
    firedRef.current = false;
    if (!endsAt) return void 0;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [endsAt]);
  const left = endsAt ? Math.max(0, Math.ceil((endsAt - now) / 1e3)) : null;
  (0, import_react.useEffect)(() => {
    var _a;
    if (left === 0 && !firedRef.current) {
      firedRef.current = true;
      (_a = expireRef.current) == null ? void 0 : _a.call(expireRef);
    }
  }, [left]);
  return left;
}
function ExamTimer({ seconds, warnAt = 300, hideable = true, label = "Time remaining", hideLabel = "Hide", showLabel = "Show", className }) {
  const [hidden, setHidden] = (0, import_react.useState)(false);
  const warn = seconds != null && seconds <= warnAt;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-exam-timer", warn && "is-warn", hidden && "is-hidden", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { role: "timer", "aria-label": label, className: "ck-exam-timer__value", children: hidden ? "" : formatClock(seconds) }),
    hideable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-exam-timer__toggle", onClick: () => setHidden((value) => !value), children: hidden ? showLabel : hideLabel })
  ] });
}
function ExamShell({ layout = "sat", header, footer, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-exam", `ck-exam--${layout}`, className), "data-exam-layout": layout, children: [
    header && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "ck-exam__head", children: header }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "ck-exam__body", children }),
    footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "ck-exam__foot", children: footer })
  ] });
}
function ExamHeader({ title, subtitle, timer, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-exam-header", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-exam-header__titles", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: subtitle })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-exam-header__timer", children: timer }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-exam-header__tools", children })
  ] });
}
function PartBanner({ title, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-part-banner", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }),
    children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children })
  ] });
}
function SplitPane({ start, end, defaultRatio = 0.5, min = 0.25, label = "Resize panes", className }) {
  const [ratio, setRatio] = (0, import_react.useState)(defaultRatio);
  const ref = (0, import_react.useRef)(null);
  const clamp = (0, import_react.useCallback)((value) => Math.min(1 - min, Math.max(min, value)), [min]);
  const onPointerDown = (event) => {
    event.preventDefault();
    const box = ref.current.getBoundingClientRect();
    const move = (e) => setRatio(clamp((e.clientX - box.left) / box.width));
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  const onKeyDown = (event) => {
    const step = { ArrowLeft: -0.05, ArrowRight: 0.05 }[event.key];
    if (step) {
      event.preventDefault();
      setRatio((value) => clamp(value + step));
    }
    if (event.key === "Home") {
      event.preventDefault();
      setRatio(min);
    }
    if (event.key === "End") {
      event.preventDefault();
      setRatio(1 - min);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref, className: cx("ck-split", className), style: { "--ck-split": `${ratio * 100}%` }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-split__pane", children: start }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        role: "separator",
        tabIndex: 0,
        "aria-orientation": "vertical",
        "aria-label": label,
        "aria-valuemin": Math.round(min * 100),
        "aria-valuemax": Math.round((1 - min) * 100),
        "aria-valuenow": Math.round(ratio * 100),
        className: "ck-split__divider",
        onPointerDown,
        onKeyDown,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-split__pane", children: end })
  ] });
}
function PassagePane({ title, subtitle, html, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: cx("ck-passage", className), children: [
    title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "ck-passage__title", children: title }),
    subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "ck-passage__sub", children: subtitle }),
    html != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-passage__body", dangerouslySetInnerHTML: { __html: html } }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-passage__body", children })
  ] });
}
function AudioPlayer({ src, mode = "review", startAt = 0, autoPlay = false, onEnded, onProgress, label = "Audio", playLabel = "Play", pauseLabel = "Pause", className }) {
  const ref = (0, import_react.useRef)(null);
  const [playing, setPlaying] = (0, import_react.useState)(false);
  const [started, setStarted] = (0, import_react.useState)(false);
  const [time, setTime] = (0, import_react.useState)(0);
  const [duration, setDuration] = (0, import_react.useState)(0);
  const [volume, setVolume] = (0, import_react.useState)(1);
  const exam = mode === "exam";
  (0, import_react.useEffect)(() => {
    const audio = ref.current;
    if (!audio) return void 0;
    const onMeta = () => {
      setDuration(audio.duration || 0);
      if (startAt) audio.currentTime = startAt;
    };
    audio.addEventListener("loadedmetadata", onMeta);
    return () => audio.removeEventListener("loadedmetadata", onMeta);
  }, [src, startAt]);
  (0, import_react.useEffect)(() => {
    if (ref.current) ref.current.volume = volume;
  }, [volume]);
  (0, import_react.useEffect)(() => {
    if (autoPlay && ref.current) ref.current.play().then(() => setStarted(true)).catch(() => {
    });
  }, [autoPlay, src]);
  const toggle = () => {
    const audio = ref.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {
      });
      setStarted(true);
    } else if (!exam) audio.pause();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-audio", exam && "ck-audio--exam", className), role: "group", "aria-label": label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "audio",
      {
        ref,
        src,
        preload: "auto",
        onPlay: () => setPlaying(true),
        onPause: () => setPlaying(false),
        onEnded: () => {
          setPlaying(false);
          onEnded == null ? void 0 : onEnded();
        },
        onTimeUpdate: (event) => {
          setTime(event.currentTarget.currentTime);
          onProgress == null ? void 0 : onProgress(event.currentTarget.currentTime);
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-audio__play", onClick: toggle, disabled: exam && started, "aria-label": playing ? pauseLabel : playLabel, children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 24 24", fill: "currentColor", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "6", y: "5", width: "4", height: "14", rx: "1" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "14", y: "5", width: "4", height: "14", rx: "1" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" }) }) }),
    exam ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-audio__track", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: `${duration ? time / duration * 100 : 0}%` } }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "range", className: "ck-audio__seek", "aria-label": "Seek", min: 0, max: duration || 0, step: 0.1, value: time, onChange: (event) => {
      ref.current.currentTime = Number(event.target.value);
    } }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ck-audio__time", children: [
      formatClock(time),
      " / ",
      formatClock(duration)
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "range", className: "ck-audio__volume", "aria-label": "Volume", min: 0, max: 1, step: 0.05, value: volume, onChange: (event) => setVolume(Number(event.target.value)) })
  ] });
}
function QuestionPalette({ parts = [], currentId, onSelect, label = "Questions", ofLabel = "of", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: cx("ck-palette", className), "aria-label": label, children: parts.map((part) => {
    const isCurrent = part.items.some((item) => item.id === currentId);
    const answered = part.items.filter((item) => item.answered).length;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-palette__part", isCurrent && "is-current"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "ck-palette__label", onClick: () => part.items[0] && (onSelect == null ? void 0 : onSelect(part.items[0].id)), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: part.label }),
        !isCurrent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          answered,
          " ",
          ofLabel,
          " ",
          part.items.length
        ] })
      ] }),
      isCurrent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { className: "ck-palette__items", children: part.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          onClick: () => onSelect == null ? void 0 : onSelect(item.id),
          "aria-current": item.id === currentId ? "step" : void 0,
          "aria-label": `Question ${item.label}${item.answered ? ", answered" : ""}${item.flagged ? ", marked for review" : ""}`,
          className: cx("ck-palette__item", item.answered && "is-answered", item.flagged && "is-flagged"),
          children: item.label
        }
      ) }, item.id)) })
    ] }, part.label);
  }) });
}
function QuestionGrid({ items = [], currentId, onSelect, label = "Questions", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { className: cx("ck-qgrid", className), "aria-label": label, children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: "button",
      onClick: () => onSelect == null ? void 0 : onSelect(item.id),
      "aria-current": item.id === currentId ? "step" : void 0,
      className: cx("ck-palette__item", item.answered && "is-answered", item.flagged && "is-flagged"),
      children: item.label
    }
  ) }, item.id)) });
}
function ReviewToggle({ flagged = false, onChange, label = "Mark for review", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", "aria-pressed": flagged, className: cx("ck-review-toggle", className), onClick: () => onChange == null ? void 0 : onChange(!flagged), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", fill: flagged ? "currentColor" : "none", stroke: "currentColor", strokeWidth: "2", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 21V4h11l-2 4 2 4H6" }) }),
    label
  ] });
}
function QuestionGroup({ range, instructions, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: cx("ck-qgroup", className), children: [
    range && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "ck-qgroup__range", children: range }),
    instructions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-qgroup__instructions", children: instructions }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-qgroup__items", children })
  ] });
}
function QuestionItem({ id, number, prompt, active = false, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { id, className: cx("ck-qitem", active && "is-active", className), children: [
    number != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-qitem__num", children: number }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-qitem__main", children: [
      prompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-qitem__prompt", children: prompt }),
      children
    ] })
  ] });
}
function ChoiceList({ options = [], value, onChange, multiple = false, max, lettered = true, label, name, className }) {
  const autoName = (0, import_react.useId)();
  const selected = multiple ? Array.isArray(value) ? value : [] : value;
  const full = multiple && max != null && selected.length >= max;
  const toggle = (optionValue) => {
    if (!multiple) return onChange == null ? void 0 : onChange(optionValue);
    return onChange == null ? void 0 : onChange(selected.includes(optionValue) ? selected.filter((v) => v !== optionValue) : [...selected, optionValue]);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: multiple ? "group" : "radiogroup", "aria-label": label, className: cx("ck-choices", className), children: options.map((option, index) => {
    const checked = multiple ? selected.includes(option.value) : selected === option.value;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: cx("ck-choice", checked && "is-checked"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: multiple ? "checkbox" : "radio", name: name || autoName, checked, disabled: !checked && full, onChange: () => toggle(option.value) }),
      lettered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-choice__letter", children: option.letter || LETTERS[index] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-choice__label", children: option.label })
    ] }, option.value);
  }) });
}
var JUDGEMENTS = {
  tfng: [["TRUE", "True"], ["FALSE", "False"], ["NOT GIVEN", "Not given"]],
  ynng: [["YES", "Yes"], ["NO", "No"], ["NOT GIVEN", "Not given"]]
};
function JudgementChoice({ kind = "tfng", value, onChange, label, labels = {}, className }) {
  const options = JUDGEMENTS[kind].map(([v, l]) => ({ value: v, label: labels[v] || l }));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceList, { className: cx("ck-choices--inline", className), options, value, onChange, lettered: false, label });
}
function GapInput({ number, value = "", onChange, label, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx("ck-gap", className), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "input",
    {
      type: "text",
      autoComplete: "off",
      spellCheck: false,
      "aria-label": label || `Question ${number}`,
      placeholder: number != null ? String(number) : void 0,
      value,
      onChange: (event) => onChange == null ? void 0 : onChange(event.target.value),
      style: { "--ck-gap-ch": Math.max(6, value.length + 2) },
      ...props
    }
  ) });
}
function GapText({ text = "", values = {}, onChange, className }) {
  const parts = text.split(/(\{\{\d+\}\})/g);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cx("ck-gap-text", className), children: parts.map((part, index) => {
    const match = part.match(/^\{\{(\d+)\}\}$/);
    if (match) {
      const n = Number(match[1]);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GapInput, { number: n, value: values[n] || "", onChange: (v) => onChange == null ? void 0 : onChange(n, v) }, index);
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.default.Fragment, { children: part }, index);
  }) });
}
function OptionBank({ title, options = [], className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-option-bank", className), children: [
    title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", { children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: option.value }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: option.label })
    ] }, option.value)) })
  ] });
}
function MatchingSelect({ number, prompt, options = [], value = "", onChange, placeholder = "Choose", className }) {
  const id = (0, import_react.useId)();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-match", className), children: [
    number != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-qitem__num", children: number }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { htmlFor: id, className: "ck-match__prompt", children: prompt }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", { id, className: "ck-input ck-input--sm ck-match__select", value, onChange: (event) => onChange == null ? void 0 : onChange(event.target.value), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "", children: placeholder }),
      options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: option.value, children: option.short ? option.value : `${option.value}  ${option.label}` }, option.value))
    ] })
  ] });
}
var countWords = (text) => (String(text || "").trim().match(/\S+/g) || []).length;
function EssayBox({ value = "", onChange, minWords, label = "Your answer", wordsLabel = "Words", className, ...props }) {
  const words = countWords(value);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-essay", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { className: "ck-essay__input", "aria-label": label, value, spellCheck: false, onChange: (event) => onChange == null ? void 0 : onChange(event.target.value), ...props }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-essay__count", minWords && words < minWords && "is-short"), "aria-live": "polite", children: [
      wordsLabel,
      ": ",
      words,
      minWords ? ` / ${minWords}` : ""
    ] })
  ] });
}
function SpeakingRecorder({ prepSeconds = 0, maxSeconds = 120, allowRetry = false, onComplete, labels = {}, className }) {
  const t = { start: "Start", prep: "Preparation", recording: "Recording", stop: "Stop", retry: "Record again", denied: "Microphone access is blocked.", ...labels };
  const [phase, setPhase] = (0, import_react.useState)("idle");
  const [left, setLeft] = (0, import_react.useState)(0);
  const [url, setUrl] = (0, import_react.useState)("");
  const recorderRef = (0, import_react.useRef)(null);
  const startedRef = (0, import_react.useRef)(0);
  const streamRef = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => () => {
    var _a;
    return (_a = streamRef.current) == null ? void 0 : _a.getTracks().forEach((track) => track.stop());
  }, []);
  (0, import_react.useEffect)(() => () => {
    if (url) URL.revokeObjectURL(url);
  }, [url]);
  const record = (0, import_react.useCallback)(async () => {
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
  const stop = (0, import_react.useCallback)(() => {
    var _a;
    if (((_a = recorderRef.current) == null ? void 0 : _a.state) === "recording") recorderRef.current.stop();
  }, []);
  (0, import_react.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-recorder", `is-${phase}`, className), children: [
    phase === "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-btn ck-btn--primary", onClick: begin, children: t.start }),
    phase === "prep" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-recorder__status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.prep }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { role: "timer", children: formatClock(left) })
    ] }),
    phase === "recording" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-recorder__status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-recorder__dot", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.recording }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { role: "timer", children: formatClock(left) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-btn ck-btn--secondary ck-btn--sm", onClick: stop, children: t.stop })
    ] }),
    phase === "done" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-recorder__status", children: [
      url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", { controls: true, src: url }),
      allowRetry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-btn ck-btn--ghost ck-btn--sm", onClick: begin, children: t.retry })
    ] }),
    phase === "denied" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "ck-recorder__error", role: "alert", children: t.denied })
  ] });
}
var formatBand = (band) => band == null || Number.isNaN(Number(band)) ? "\u2013" : Number(band).toFixed(Number(band) % 1 ? 1 : 0);
function BandScore({ band, label, size = "md", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-band", `ck-band--${size}`, className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatBand(band) }),
    label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })
  ] });
}

// src/index.js
var import_jsx_runtime2 = require("react/jsx-runtime");
var cx2 = (...parts) => parts.filter(Boolean).join(" ");
var Button = (0, import_react2.forwardRef)(function Button2({ as: Tag = "button", variant = "primary", size, icon, count, loading = false, className, children, type, disabled, ...props }, ref) {
  const iconOnly = !children && icon;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    Tag,
    {
      ref,
      type: Tag === "button" ? type || "button" : void 0,
      disabled: Tag === "button" ? disabled || loading : void 0,
      "aria-busy": loading || void 0,
      className: cx2("ck-btn", `ck-btn--${variant}`, size && `ck-btn--${size}`, iconOnly && "ck-btn--icon", className),
      ...props,
      children: [
        loading ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-spinner", "aria-hidden": "true" }) : icon,
        children,
        count != null && count !== 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-btn__count", children: count })
      ]
    }
  );
});
function IconButton({ label, icon, variant = "ghost", size = "sm", ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant, size, icon, "aria-label": label, title: label, ...props });
}
function Card({ as: Tag = "div", interactive = false, pad = true, className, children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Tag, { className: cx2("ck-card", pad && "ck-card--pad", interactive && "ck-card--interactive", className), ...props, children });
}
function IconTile({ icon, tone = "neutral", size = "md", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: cx2("ck-icon-tile", `ck-icon-tile--${tone}`, size !== "md" && `ck-icon-tile--${size}`, className), "aria-hidden": "true", children: icon });
}
function Segmented({ options, value, onChange, label, className, renderLink, size }) {
  const ref = (0, import_react2.useRef)(null);
  const [thumb, setThumb] = (0, import_react2.useState)(null);
  (0, import_react2.useLayoutEffect)(() => {
    var _a;
    const active = (_a = ref.current) == null ? void 0 : _a.querySelector('[data-active="true"]');
    if (active) setThumb({ left: active.offsetLeft, width: active.offsetWidth });
  }, [value, options]);
  (0, import_react2.useEffect)(() => {
    const onResize = () => {
      var _a;
      const active = (_a = ref.current) == null ? void 0 : _a.querySelector('[data-active="true"]');
      if (active) setThumb({ left: active.offsetLeft, width: active.offsetWidth });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const onKeyDown = (event) => {
    if (renderLink) return;
    const enabled = options.filter((option) => {
      var _a;
      return !((_a = option.attrs) == null ? void 0 : _a.disabled);
    });
    const index = enabled.findIndex((option) => option.value === value);
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    const next = step ? enabled[(index + step + enabled.length) % enabled.length] : event.key === "Home" ? enabled[0] : event.key === "End" ? enabled[enabled.length - 1] : null;
    if (!next) return;
    event.preventDefault();
    onChange == null ? void 0 : onChange(next.value);
    requestAnimationFrame(() => {
      var _a, _b;
      return (_b = (_a = ref.current) == null ? void 0 : _a.querySelector('[data-active="true"]')) == null ? void 0 : _b.focus();
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { ref, role: renderLink ? "navigation" : "radiogroup", "aria-label": label, className: cx2("ck-seg", size && `ck-seg--${size}`, className), onKeyDown, children: [
    thumb && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-seg__thumb", style: { left: thumb.left, width: thumb.width }, "aria-hidden": "true" }),
    options.map((option) => {
      const active = option.value === value;
      const content = /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        option.icon,
        option.label,
        option.suffix
      ] });
      if (renderLink) return import_react2.default.cloneElement(renderLink(option, content), { key: option.value, "data-active": active, "aria-current": active ? "page" : void 0 });
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", role: "radio", "aria-checked": active, tabIndex: active ? 0 : -1, "data-active": active, onClick: () => onChange == null ? void 0 : onChange(option.value), ...option.attrs, children: content }, option.value);
    })
  ] });
}
function Field({ label, htmlFor, hint, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck-field", children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "ck-label", htmlFor, children: label }),
    children,
    hint && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-card__sub", children: hint })
  ] });
}
var Input = (0, import_react2.forwardRef)(function Input2({ className, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { ref, className: cx2("ck-input", className), ...props });
});
var Textarea = (0, import_react2.forwardRef)(function Textarea2({ className, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { ref, className: cx2("ck-input", className), ...props });
});
var Select = (0, import_react2.forwardRef)(function Select2({ className, size, children, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("select", { ref, className: cx2("ck-input", size && `ck-input--${size}`, className), ...props, children });
});
function Badge({ tone, className, children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: cx2("ck-badge", tone && `ck-badge--${tone}`, className), ...props, children });
}
function Stat({ label, value, hint, icon, accent = false, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: cx2("ck-stat", accent && "ck-stat--accent", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ck-stat__label", children: [
      icon,
      label
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { className: "ck-stat__value", children: value }),
    hint && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-stat__hint", children: hint })
  ] });
}
function Progress({ value = 0, max = 100, label }) {
  const percent = max ? Math.max(0, Math.min(100, value / max * 100)) : 0;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-progress", role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", { style: { width: `${percent}%` } }) });
}
function Ring({ value = 0, size = 56, children, label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-ring", role: "img", "aria-label": label || `${Math.round(value)}%`, style: { "--value": Math.max(0, Math.min(100, value)), "--size": `${size}px` }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: children != null ? children : `${Math.round(value)}%` }) });
}
function EmptyState({ icon, title, children, action }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck-empty", children: [
    icon && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-empty__icon", "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: title }),
    children && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children }),
    action
  ] });
}
function Skeleton({ height = 16, width = "100%", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: cx2("ck-skeleton", className), style: { height, width }, "aria-hidden": "true" });
}
function Page({ width = "default", className, children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: cx2("ck-page", `ck-page--${width}`, className), ...props, children });
}
function PageHeader({ title, subtitle, meta, back, actions, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "ck-header", children: [
    back && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-header__back", children: back }),
    (title || subtitle || meta) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck-header__titles", children: [
      title && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { children: title }),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ck-header__sub", children: subtitle }),
      meta && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ck-header__meta", children: meta })
    ] }),
    actions && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-header__actions", children: actions }),
    children
  ] });
}
function Toolbar({ search, filters, actions, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: cx2("ck-toolbar", className), role: "toolbar", "aria-orientation": "horizontal", children: [
    search && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-toolbar__search", children: search }),
    filters && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-toolbar__filters", children: filters }),
    children,
    actions && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-toolbar__actions", children: actions })
  ] });
}
function Section({ title, description, actions, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: cx2("ck-section", className), children: [
    (title || actions) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck-section__head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        title && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { children: title }),
        description && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: description })
      ] }),
      actions && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-section__actions", children: actions })
    ] }),
    children
  ] });
}
function SlideOver({ open, title, onClose, footer, children, label }) {
  const ref = (0, import_react2.useRef)(null);
  (0, import_react2.useEffect)(() => {
    var _a;
    if (!open) return void 0;
    const previous = document.activeElement;
    (_a = ref.current) == null ? void 0 : _a.focus();
    const onKey = (event) => {
      if (event.key === "Escape") onClose == null ? void 0 : onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      var _a2;
      document.removeEventListener("keydown", onKey);
      (_a2 = previous == null ? void 0 : previous.focus) == null ? void 0 : _a2.call(previous);
    };
  }, [open, onClose]);
  if (!open) return null;
  return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-panel-backdrop", onClick: onClose, "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("aside", { ref, tabIndex: -1, role: "dialog", "aria-modal": "true", "aria-label": label || (typeof title === "string" ? title : void 0), className: "ck ck-panel", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck-panel__head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconButton, { label: "Close", onClick: onClose, icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M18 6 6 18M6 6l12 12" }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-panel__body", children }),
      footer && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-panel__foot", children: footer })
    ] })
  ] }), document.body);
}
var COLORS = ["#2563eb", "#60a5fa", "#f59e0b", "#10b981", "#f43f5e", "#a855f7"];
function burst({ x = window.innerWidth / 2, y = window.innerHeight / 2, count = 36 } = {}) {
  var _a;
  if (typeof window === "undefined" || ((_a = window.matchMedia) == null ? void 0 : _a.call(window, "(prefers-reduced-motion: reduce)").matches)) return;
  const layer = document.createElement("div");
  layer.className = "ck-burst";
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("i");
    const angle = Math.random() * Math.PI * 2, distance = 120 + Math.random() * 220;
    piece.style.cssText = `--x:${x}px;--y:${y}px;--dx:${Math.cos(angle) * distance}px;--dy:${Math.sin(angle) * distance + 140}px;--r:${Math.random() * 720 - 360}deg;--c:${COLORS[i % COLORS.length]}`;
    layer.appendChild(piece);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 1200);
}
var THEME_KEY = "ck-theme";
var darkQuery = () => typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
function getThemePreference() {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}
function resolveTheme(preference = getThemePreference()) {
  var _a;
  return preference === "system" ? ((_a = darkQuery()) == null ? void 0 : _a.matches) ? "dark" : "light" : preference;
}
function applyTheme(preference = getThemePreference()) {
  try {
    preference === "system" ? localStorage.removeItem(THEME_KEY) : localStorage.setItem(THEME_KEY, preference);
  } catch {
  }
  const resolved = resolveTheme(preference);
  document.documentElement.dataset.theme = resolved;
  document.documentElement.style.colorScheme = resolved;
  return resolved;
}
function useTheme() {
  const [preference, setPreference] = (0, import_react2.useState)(getThemePreference);
  const [resolved, setResolved] = (0, import_react2.useState)(() => resolveTheme(preference));
  (0, import_react2.useEffect)(() => {
    var _a;
    setResolved(applyTheme(preference));
    if (preference !== "system") return void 0;
    const query = darkQuery();
    const onChange = () => setResolved(applyTheme("system"));
    (_a = query == null ? void 0 : query.addEventListener) == null ? void 0 : _a.call(query, "change", onChange);
    return () => {
      var _a2;
      return (_a2 = query == null ? void 0 : query.removeEventListener) == null ? void 0 : _a2.call(query, "change", onChange);
    };
  }, [preference]);
  return { preference, resolved, setPreference };
}
var sun = /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: [
  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "12", cy: "12", r: "4" }),
  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" })
] });
var moon = /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" }) });
var auto = /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "3", y: "4", width: "18", height: "12", rx: "2" }),
  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M8 20h8M12 16v4" })
] });
function ThemeSwitch({ value, onChange, compact = false, className }) {
  const options = [["light", "Light", sun], ["dark", "Dark", moon], ["system", "System", auto]].map(([key, label, icon]) => ({ value: key, label: compact ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-sr", children: label }) : label, icon }));
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Segmented, { label: "Appearance", className: cx2("ck-theme", className), value, onChange, options });
}
var PRODUCTS = [{ value: "sat", label: "SAT" }, { value: "ielts", label: "IELTS" }];
function applyProduct(product = "sat", root = typeof document !== "undefined" ? document.documentElement : null) {
  const value = PRODUCTS.some((p) => p.value === product) ? product : "sat";
  if (root) root.dataset.product = value;
  return value;
}
function ProductSwitch({ value = "sat", onChange, label = "Product", options = PRODUCTS, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Segmented, { label, className: cx2("ck-product-switch", className), value, onChange, options });
}
function Checkbox({ checked = false, indeterminate = false, onChange, label, hint, disabled, className, id, ...props }) {
  const ref = (0, import_react2.useRef)(null);
  (0, import_react2.useEffect)(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: cx2("ck-check", disabled && "is-disabled", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { ref, id, type: "checkbox", checked, disabled, onChange: (event) => onChange == null ? void 0 : onChange(event.target.checked, event), ...props }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-check__box", "aria-hidden": "true" }),
    (label || hint) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ck-check__text", children: [
      label,
      hint && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: hint })
    ] })
  ] });
}
function Switch({ checked = false, onChange, label, disabled, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: cx2("ck-switch", disabled && "is-disabled", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", role: "switch", checked, "aria-checked": checked, disabled, onChange: (event) => onChange == null ? void 0 : onChange(event.target.checked, event), ...props }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-switch__track", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {}) }),
    label && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-switch__label", children: label })
  ] });
}
function RadioGroup({ name, value, onChange, options, label, variant = "list", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { role: "radiogroup", "aria-label": label, className: cx2("ck-radios", `ck-radios--${variant}`, className), children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: cx2("ck-radio", option.value === value && "is-checked", option.disabled && "is-disabled"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "radio", name, value: option.value, checked: option.value === value, disabled: option.disabled, onChange: () => onChange == null ? void 0 : onChange(option.value) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-radio__dot", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ck-radio__text", children: [
      option.label,
      option.hint && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: option.hint })
    ] })
  ] }, option.value)) });
}
function Chip({ selected = false, onClick, icon, count, children, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", "aria-pressed": selected, onClick, className: cx2("ck-chip", className), ...props, children: [
    icon,
    children,
    count != null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-chip__count", children: count })
  ] });
}
function Menu({ trigger, items, label = "More actions", align = "end", className }) {
  const [open, setOpen] = (0, import_react2.useState)(false);
  const root = (0, import_react2.useRef)(null);
  (0, import_react2.useEffect)(() => {
    if (!open) return void 0;
    const close = (event) => {
      var _a;
      if (!((_a = root.current) == null ? void 0 : _a.contains(event.target))) setOpen(false);
    };
    const key = (event) => {
      var _a, _b, _c;
      if (event.key === "Escape") {
        setOpen(false);
        (_b = (_a = root.current) == null ? void 0 : _a.querySelector("[aria-haspopup]")) == null ? void 0 : _b.focus();
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const list = [...root.current.querySelectorAll('[role="menuitem"]:not([disabled])')];
        const at = list.indexOf(document.activeElement);
        (_c = list[(at + (event.key === "ArrowDown" ? 1 : -1) + list.length) % list.length]) == null ? void 0 : _c.focus();
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", key);
    requestAnimationFrame(() => {
      var _a, _b;
      return (_b = (_a = root.current) == null ? void 0 : _a.querySelector('[role="menuitem"]:not([disabled])')) == null ? void 0 : _b.focus();
    });
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { ref: root, className: cx2("ck-menu", className), children: [
    import_react2.default.cloneElement(trigger, { "aria-haspopup": "menu", "aria-expanded": open, onClick: () => setOpen(!open) }),
    open && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { role: "menu", "aria-label": label, className: cx2("ck-menu__list", `ck-menu__list--${align}`), children: items.map((item, index) => item === "divider" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("hr", { className: "ck-menu__divider" }, index) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "button",
      {
        type: "button",
        role: "menuitem",
        disabled: item.disabled,
        className: cx2("ck-menu__item", item.danger && "is-danger"),
        onClick: () => {
          var _a;
          setOpen(false);
          (_a = item.onSelect) == null ? void 0 : _a.call(item);
        },
        children: [
          item.icon,
          item.label
        ]
      },
      item.label
    )) })
  ] });
}
function Tooltip({ label, children, side = "top" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: cx2("ck-tooltip", `ck-tooltip--${side}`), "data-tip": label, children });
}
var dialogCount = 0;
function Dialog({ open, title, description, onClose, footer, children, tone, size = "sm", closeLabel = "Close" }) {
  const ref = (0, import_react2.useRef)(null);
  const [id] = (0, import_react2.useState)(() => `ck-dialog-${++dialogCount}`);
  (0, import_react2.useEffect)(() => {
    if (!open) return void 0;
    const previous = document.activeElement;
    const onKey = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose == null ? void 0 : onClose();
      }
      if (event.key !== "Tab" || !ref.current) return;
      const focusable = [...ref.current.querySelectorAll('button:not([disabled]), input:not([disabled]), select, textarea, [href], [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      var _a, _b, _c;
      return (_c = ((_a = ref.current) == null ? void 0 : _a.querySelector("[autofocus], .ck-dialog__body input, .ck-dialog__body textarea, .ck-dialog__body select")) || ((_b = ref.current) == null ? void 0 : _b.querySelector("button, input, [tabindex]"))) == null ? void 0 : _c.focus();
    });
    return () => {
      var _a;
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      (_a = previous == null ? void 0 : previous.focus) == null ? void 0 : _a.call(previous);
    };
  }, [open, onClose]);
  if (!open) return null;
  return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck ck-dialog-root", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-dialog__backdrop", onClick: onClose }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { ref, role: tone === "danger" ? "alertdialog" : "dialog", "aria-modal": "true", "aria-labelledby": `${id}-title`, "aria-describedby": description ? `${id}-desc` : void 0, className: cx2("ck-dialog", `ck-dialog--${size}`), children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "ck-dialog__head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: `${id}-title`, children: title }),
          description && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { id: `${id}-desc`, className: "ck-dialog__desc", children: description })
        ] }),
        size !== "sm" && onClose && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ck-dialog__close", "aria-label": closeLabel, onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M6 6l12 12M18 6 6 18" }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-dialog__body", children }),
      footer && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("footer", { className: "ck-dialog__footer", children: footer })
    ] })
  ] }), document.body);
}
var searchIcon = /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "11", cy: "11", r: "6.5" }),
  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m16 16 4.5 4.5" })
] });
var comboCount = 0;
function SearchField({ value, onChange, onSelect, suggestions, placeholder = "Search", label = "Search", className, renderSuggestion, ...props }) {
  const [open, setOpen] = (0, import_react2.useState)(false);
  const [active, setActive] = (0, import_react2.useState)(-1);
  const [id] = (0, import_react2.useState)(() => `ck-search-${++comboCount}`);
  const list = suggestions || [];
  const showList = open && list.length > 0;
  const pick = (item) => {
    onSelect == null ? void 0 : onSelect(item);
    setOpen(false);
    setActive(-1);
  };
  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      if (showList) {
        event.stopPropagation();
        setOpen(false);
      } else if (value) onChange("");
      return;
    }
    if (!showList) {
      if (event.key === "ArrowDown" && list.length) setOpen(true);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => (index + 1) % list.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => (index <= 0 ? list.length : index) - 1);
    } else if (event.key === "Enter" && active >= 0) {
      event.preventDefault();
      pick(list[active]);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: cx2("ck-search", className), children: [
    searchIcon,
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "input",
      {
        type: "search",
        className: "ck-input ck-search__input",
        value,
        placeholder,
        "aria-label": label,
        role: suggestions ? "combobox" : void 0,
        "aria-expanded": suggestions ? showList : void 0,
        "aria-controls": suggestions ? `${id}-list` : void 0,
        "aria-activedescendant": showList && active >= 0 ? `${id}-${active}` : void 0,
        "aria-autocomplete": suggestions ? "list" : void 0,
        onChange: (event) => {
          onChange(event.target.value);
          setOpen(true);
          setActive(-1);
        },
        onFocus: () => setOpen(true),
        onBlur: () => setTimeout(() => setOpen(false), 120),
        onKeyDown,
        ...props
      }
    ),
    value && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ck-search__clear", "aria-label": "Clear search", onMouseDown: (event) => event.preventDefault(), onClick: () => onChange(""), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M8 8l8 8M16 8l-8 8" }) }) }),
    showList && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { id: `${id}-list`, role: "listbox", className: "ck-search__list", children: list.map((item, index) => {
      var _a, _b;
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "li",
        {
          id: `${id}-${index}`,
          role: "option",
          "aria-selected": index === active,
          className: cx2("ck-search__option", index === active && "is-active"),
          onMouseDown: (event) => event.preventDefault(),
          onClick: () => pick(item),
          onMouseEnter: () => setActive(index),
          children: renderSuggestion ? renderSuggestion(item) : item.label
        },
        (_b = (_a = item.id) != null ? _a : item.value) != null ? _b : index
      );
    }) })
  ] });
}
var pad2 = (n) => String(n).padStart(2, "0");
var toISODate = (date) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
var fromISODate = (value) => {
  const [y, m, d] = String(value || "").split("-").map(Number);
  return y && m && d ? new Date(y, m - 1, d) : null;
};
var WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
function Calendar({ value, onChange, min, max, marks = {}, label = "Calendar", locale, rangeStart, rangeEnd }) {
  const selected = fromISODate(value);
  const [view, setView] = (0, import_react2.useState)(() => {
    const base = selected || /* @__PURE__ */ new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const [focus, setFocus] = (0, import_react2.useState)(() => value || toISODate(/* @__PURE__ */ new Date()));
  const gridRef = (0, import_react2.useRef)(null);
  (0, import_react2.useEffect)(() => {
    var _a, _b;
    (_b = (_a = gridRef.current) == null ? void 0 : _a.querySelector(`[data-day="${focus}"]`)) == null ? void 0 : _b.focus({ preventScroll: true });
  }, [focus]);
  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7;
  const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, index) => new Date(view.getFullYear(), view.getMonth(), index + 1))];
  const today = toISODate(/* @__PURE__ */ new Date());
  const disabled = (iso) => min && iso < min || max && iso > max;
  const move = (date, delta) => {
    const next = new Date(date);
    next.setDate(next.getDate() + delta);
    setView(new Date(next.getFullYear(), next.getMonth(), 1));
    setFocus(toISODate(next));
  };
  const onKeyDown = (event, date) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];
    if (step) {
      event.preventDefault();
      move(date, step);
    }
  };
  const shift = (delta) => setView((current) => new Date(current.getFullYear(), current.getMonth() + delta, 1));
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck-calendar", role: "group", "aria-label": label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck-calendar__head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ck-calendar__nav", "aria-label": "Previous month", onClick: () => shift(-1), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m15 6-6 6 6 6" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { "aria-live": "polite", children: view.toLocaleDateString(locale, { month: "long", year: "numeric" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ck-calendar__nav", "aria-label": "Next month", onClick: () => shift(1), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m9 6 6 6-6 6" }) }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { ref: gridRef, className: "ck-calendar__grid", role: "grid", children: [
      WEEKDAYS.map((day) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-calendar__dow", "aria-hidden": "true", children: day }, day)),
      cells.map((date, index) => {
        if (!date) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {}, `blank-${index}`);
        const iso = toISODate(date);
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            "data-day": iso,
            tabIndex: iso === focus ? 0 : -1,
            disabled: disabled(iso),
            "aria-pressed": iso === value || iso === rangeStart || iso === rangeEnd,
            "aria-current": iso === today ? "date" : void 0,
            "aria-label": date.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
            className: cx2("ck-calendar__day", (iso === value || iso === rangeStart || iso === rangeEnd) && "is-selected", rangeStart && rangeEnd && iso > rangeStart && iso < rangeEnd && "is-in-range", iso === today && "is-today", marks[iso] && "has-mark"),
            onKeyDown: (event) => onKeyDown(event, date),
            onClick: () => {
              setFocus(iso);
              onChange == null ? void 0 : onChange(iso);
            },
            children: date.getDate()
          },
          iso
        );
      })
    ] })
  ] });
}
function DatePicker({ value, onChange, min, max, placeholder = "Pick a date", label = "Date", locale, className, clearable = false }) {
  const [open, setOpen] = (0, import_react2.useState)(false);
  const ref = (0, import_react2.useRef)(null);
  (0, import_react2.useEffect)(() => {
    if (!open) return void 0;
    alignPop(ref.current);
    const onDown = (event) => {
      var _a;
      if (!((_a = ref.current) == null ? void 0 : _a.contains(event.target))) setOpen(false);
    };
    const onKey = (event) => {
      var _a, _b;
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpen(false);
        (_b = (_a = ref.current) == null ? void 0 : _a.querySelector(".ck-datepicker__button")) == null ? void 0 : _b.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const date = fromISODate(value);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { ref, className: cx2("ck-datepicker", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "ck-input ck-datepicker__button", "aria-haspopup": "dialog", "aria-expanded": open, "aria-label": `${label}: ${date ? date.toLocaleDateString(locale) : "not set"}`, onClick: () => setOpen((value2) => !value2), children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "3.5", y: "5", width: "17", height: "15", rx: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M3.5 10h17M8 3v4M16 3v4" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: date ? "" : "ck-datepicker__placeholder", children: date ? date.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" }) : placeholder })
    ] }),
    clearable && value && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ck-search__clear", "aria-label": `Clear ${label}`, onClick: () => onChange == null ? void 0 : onChange(""), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M8 8l8 8M16 8l-8 8" }) }) }),
    open && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-datepicker__pop", role: "dialog", "aria-label": label, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Calendar, { value, min, max, locale, label, onChange: (iso) => {
      onChange == null ? void 0 : onChange(iso);
      setOpen(false);
    } }) })
  ] });
}
function DateTimePicker({ value, onChange, min, max, label = "Date and time", locale, className, defaultTime = "23:59", required }) {
  const [date = "", time = ""] = String(value || "").split("T");
  const set = (nextDate, nextTime) => onChange == null ? void 0 : onChange(nextDate ? `${nextDate}T${nextTime || defaultTime}` : "");
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: cx2("ck-datetime", className), role: "group", "aria-label": label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DatePicker, { value: date, min: min == null ? void 0 : min.slice(0, 10), max: max == null ? void 0 : max.slice(0, 10), locale, label: `${label} date`, onChange: (next) => set(next, time) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "time", className: "ck-input ck-datetime__time", "aria-label": `${label} time`, value: time.slice(0, 5), required, disabled: !date, onChange: (event) => set(date, event.target.value) })
  ] });
}
var alignPop = (root) => requestAnimationFrame(() => {
  const pop = root == null ? void 0 : root.querySelector(".ck-datepicker__pop");
  if (pop && pop.getBoundingClientRect().right > window.innerWidth - 8) pop.classList.add("is-end");
});
var usePopover = () => {
  const [open, setOpen] = (0, import_react2.useState)(false);
  const ref = (0, import_react2.useRef)(null);
  (0, import_react2.useEffect)(() => {
    if (!open) return void 0;
    alignPop(ref.current);
    const onDown = (event) => {
      var _a;
      if (!((_a = ref.current) == null ? void 0 : _a.contains(event.target))) setOpen(false);
    };
    const onKey = (event) => {
      var _a, _b;
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpen(false);
        (_b = (_a = ref.current) == null ? void 0 : _a.querySelector("button")) == null ? void 0 : _b.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return [open, setOpen, ref];
};
function DateRangePicker({ value = {}, onChange, min, max, label = "Dates", placeholder = "Any date", locale, className }) {
  const [open, setOpen, ref] = usePopover();
  const [picking, setPicking] = (0, import_react2.useState)(null);
  const { from = "", to = "" } = value;
  const fmt = (iso) => {
    var _a;
    return (_a = fromISODate(iso)) == null ? void 0 : _a.toLocaleDateString(locale, { day: "numeric", month: "short" });
  };
  const text = from && to ? `${fmt(from)} \u2013 ${fmt(to)}` : from ? `From ${fmt(from)}` : to ? `Until ${fmt(to)}` : placeholder;
  const pick = (iso) => {
    if (!picking) {
      setPicking(iso);
      onChange == null ? void 0 : onChange({ from: iso, to: "" });
      return;
    }
    const [a, b] = iso < picking ? [iso, picking] : [picking, iso];
    setPicking(null);
    onChange == null ? void 0 : onChange({ from: a, to: b });
    setOpen(false);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { ref, className: cx2("ck-datepicker ck-daterange", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "ck-input ck-datepicker__button", "aria-haspopup": "dialog", "aria-expanded": open, "aria-label": `${label}: ${from || to ? text : "any"}`, onClick: () => {
      setPicking(null);
      setOpen((current) => !current);
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "3.5", y: "5", width: "17", height: "15", rx: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M3.5 10h17M8 3v4M16 3v4" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: from || to ? "" : "ck-datepicker__placeholder", children: text })
    ] }),
    (from || to) && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ck-search__clear", "aria-label": `Clear ${label}`, onClick: () => {
      setPicking(null);
      onChange == null ? void 0 : onChange({ from: "", to: "" });
    }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M8 8l8 8M16 8l-8 8" }) }) }),
    open && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck-datepicker__pop", role: "dialog", "aria-label": label, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ck-daterange__hint", "aria-live": "polite", children: picking ? "Now pick the end date" : "Pick the start date" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Calendar, { rangeStart: from, rangeEnd: to, min, max, locale, label, onChange: pick })
    ] })
  ] });
}
var FilterSelect = (0, import_react2.forwardRef)(function FilterSelect2({ label, icon, className, children, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: cx2("ck-filter", className), children: [
    icon,
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-filter__label", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("select", { ref, "aria-label": label, ...props, children })
  ] });
});
function SelectionBar({ count = 0, noun = "selected", onClear, children, className }) {
  if (!count) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: cx2("ck-selbar", className), role: "region", "aria-label": "Selection actions", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("strong", { className: "ck-selbar__count", "aria-live": "polite", children: [
      count,
      " ",
      noun
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-selbar__actions", children }),
    onClear && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ck-btn ck-btn--ghost ck-btn--sm", onClick: onClear, children: "Clear" })
  ] });
}
function PlanCard({ name, price, period, description, features = [], action, featured = false, badge, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: cx2("ck-plan", featured && "is-featured", className), "aria-label": name, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck-plan__head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: name }),
      badge && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-badge ck-badge--accent", children: badge })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "ck-plan__price", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: price }),
      period && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: period })
    ] }),
    description && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ck-plan__desc", children: description }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "ck-plan__features", children: features.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m5 12.5 4.5 4.5L19 7.5" }) }),
      feature
    ] }, String(feature))) }),
    action && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-plan__action", children: action })
  ] });
}
function FileDrop({ accept, onFile, preview, onClear, label = "Drop a file here or browse", hint, disabled, className }) {
  const [over, setOver] = (0, import_react2.useState)(false);
  const input = (0, import_react2.useRef)(null);
  const take = (files) => {
    const file = files == null ? void 0 : files[0];
    if (file && !disabled) onFile == null ? void 0 : onFile(file);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      className: cx2("ck-filedrop", over && "is-over", preview && "has-preview", className),
      onDragOver: (event) => {
        event.preventDefault();
        setOver(true);
      },
      onDragLeave: () => setOver(false),
      onDrop: (event) => {
        event.preventDefault();
        setOver(false);
        take(event.dataTransfer.files);
      },
      children: [
        preview ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: preview, alt: "", className: "ck-filedrop__preview" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", className: "ck-filedrop__icon", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck-filedrop__text", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ck-filedrop__browse", disabled, onClick: () => {
            var _a;
            return (_a = input.current) == null ? void 0 : _a.click();
          }, children: label }),
          hint && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: hint })
        ] }),
        preview && onClear && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ck-btn ck-btn--secondary ck-btn--sm", onClick: onClear, children: "Remove" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { ref: input, type: "file", accept, hidden: true, onChange: (event) => {
          take(event.target.files);
          event.target.value = "";
        } })
      ]
    }
  );
}
function CopyBlock({ text, label = "Copy", copiedLabel = "Copied", maxHeight = 220, className }) {
  const [copied, setCopied] = (0, import_react2.useState)(false);
  (0, import_react2.useEffect)(() => {
    if (!copied) return void 0;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: cx2("ck-copyblock", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("pre", { style: { maxHeight }, tabIndex: 0, children: text }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: cx2("ck-btn ck-btn--sm", copied ? "ck-btn--secondary" : "ck-btn--primary", "ck-copyblock__button"), onClick: copy, "aria-live": "polite", children: copied ? copiedLabel : label })
  ] });
}
function Alert({ tone = "info", title, icon, children, action, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { role: tone === "danger" ? "alert" : "status", className: cx2("ck-alert", `ck-alert--${tone}`, className), children: [
    icon && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-alert__icon", "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck-alert__text", children: [
      title && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: title }),
      children
    ] }),
    action
  ] });
}
function Spinner({ size = 18, label = "Loading" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-spinner ck-spinner--standalone", style: { width: size, height: size }, role: "status", "aria-label": label });
}
function BackLink({ as: Tag = "a", children = "Back", icon, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Tag, { className: cx2("ck-back", className), ...props, children: [
    icon || /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m15 18-6-6 6-6" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children })
  ] });
}
function Breadcrumbs({ items, label = "Breadcrumb" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("nav", { "aria-label": label, className: "ck-crumbs", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { children: items.map((item, index) => {
    const last = index === items.length - 1;
    const { label: text, as: Tag = "a", ...props } = item;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: last ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-current": "page", children: text }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Tag, { ...props, children: text }) }, index);
  }) }) });
}
function Pagination({ page, pages, onChange, label = "Pages" }) {
  if (pages <= 1) return null;
  const list = [...new Set([1, page - 1, page, page + 1, pages].filter((n) => n >= 1 && n <= pages))].sort((a, b) => a - b);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("nav", { "aria-label": label, className: "ck-pages", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", disabled: page <= 1, onClick: () => onChange(page - 1), "aria-label": "Previous page", children: "\u2039" }),
    list.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_react2.default.Fragment, { children: [
      i > 0 && n - list[i - 1] > 1 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", children: "\u2026" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", "aria-current": n === page ? "page" : void 0, onClick: () => onChange(n), children: n })
    ] }, n)),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", disabled: page >= pages, onClick: () => onChange(page + 1), "aria-label": "Next page", children: "\u203A" })
  ] });
}
function Avatar({ name = "", src, size = 32, className }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join("");
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: cx2("ck-avatar", className), style: { width: size, height: size, fontSize: size * 0.4 }, "aria-label": name || void 0, role: name ? "img" : void 0, children: src ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src, alt: "" }) : initials });
}
function Kbd({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("kbd", { className: "ck-kbd", children });
}
function Divider({ label }) {
  return label ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-divider ck-divider--label", role: "separator", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: label }) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("hr", { className: "ck-divider" });
}
function Table({ columns, rows, rowKey = (row) => row.id, empty = "Nothing here yet.", caption }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-table-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("table", { className: "ck-table", children: [
    caption && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("caption", { children: caption }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tr", { children: columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { scope: "col", style: { textAlign: column.align }, children: column.label }, column.key)) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: rows.length ? rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tr", { children: columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { style: { textAlign: column.align }, children: column.render ? column.render(row, index) : row[column.key] }, column.key)) }, rowKey(row, index))) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { colSpan: columns.length, className: "ck-table__empty", children: empty }) }) })
  ] }) });
}
function PageLoader({ src, label = "Loading", size = 154, fullScreen = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: cx2("ck-page-loader", fullScreen && "ck-page-loader--full"), role: "status", children: [
    src ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src, width: size, height: Math.round(size * 1.11), alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-spinner ck-spinner--standalone", style: { width: 40, height: 40 } }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-sr", children: label })
  ] });
}
function LoadingDots({ label = "Loading" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ck-dots", role: "status", "aria-label": label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", {})
  ] });
}
function IndeterminateBar({ label = "Loading" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-indeterminate", role: "progressbar", "aria-label": label, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", {}) });
}
function SkeletonText({ lines = 3 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-skeleton-text", "aria-hidden": "true", children: Array.from({ length: lines }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-skeleton", style: { height: 12, width: i === lines - 1 ? "62%" : "100%" } }, i)) });
}
function SkeletonCard() {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ck-card ck-card--pad ck-skeleton-card", "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-skeleton", style: { width: 36, height: 36, borderRadius: 10 } }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { flex: 1, display: "grid", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-skeleton", style: { height: 14, width: "55%" } }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-skeleton", style: { height: 12, width: "85%" } })
    ] })
  ] });
}
var reduced = () => {
  var _a;
  return typeof window !== "undefined" && ((_a = window.matchMedia) == null ? void 0 : _a.call(window, "(prefers-reduced-motion: reduce)").matches);
};
function AnimatedNumber({ value = 0, duration = 700, format = (n) => Math.round(n).toLocaleString() }) {
  const [shown, setShown] = (0, import_react2.useState)(reduced() ? value : 0);
  const from = (0, import_react2.useRef)(0);
  (0, import_react2.useEffect)(() => {
    if (reduced()) {
      setShown(value);
      return void 0;
    }
    const start = performance.now();
    const origin = from.current;
    let frame;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setShown(origin + (value - origin) * eased);
      if (t < 1) frame = requestAnimationFrame(step);
      else from.current = value;
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-number", children: format(shown) });
}
function Reveal({ as: Tag = "div", delay = 0, className, children, ...props }) {
  const ref = (0, import_react2.useRef)(null);
  const [seen, setSeen] = (0, import_react2.useState)(false);
  (0, import_react2.useEffect)(() => {
    if (reduced() || typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return void 0;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Tag, { ref, className: cx2("ck-reveal", seen && "is-in", className), style: { transitionDelay: `${delay}ms` }, ...props, children });
}
var toastListeners = /* @__PURE__ */ new Set();
var toastId = 0;
function toast(input) {
  const item = typeof input === "string" ? { title: input } : input;
  const next = { id: ++toastId, tone: "info", duration: 4e3, ...item };
  toastListeners.forEach((listener) => listener(next));
  return next.id;
}
function Toaster() {
  const [items, setItems] = (0, import_react2.useState)([]);
  (0, import_react2.useEffect)(() => {
    const add = (item) => {
      setItems((list) => [...list.slice(-2), item]);
      setTimeout(() => setItems((list) => list.filter((other) => other.id !== item.id)), item.duration);
    };
    toastListeners.add(add);
    return () => toastListeners.delete(add);
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck ck-toaster", "aria-live": "polite", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: cx2("ck-toast", `ck-toast--${item.tone}`), role: "status", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-toast__dot", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-toast__text", children: item.title }),
    item.action
  ] }, item.id)) });
}
function Accordion({ items, defaultOpen }) {
  const [open, setOpen] = (0, import_react2.useState)(defaultOpen != null ? defaultOpen : null);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-accordion", children: items.map((item) => {
    const isOpen = open === item.id;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: cx2("ck-accordion__item", isOpen && "is-open"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", "aria-expanded": isOpen, "aria-controls": `ck-acc-${item.id}`, onClick: () => setOpen(isOpen ? null : item.id), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m6 9 6 6 6-6" }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { id: `ck-acc-${item.id}`, className: "ck-accordion__panel", hidden: !isOpen, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { children: item.content }) })
    ] }, item.id);
  }) });
}
function Steps({ steps, current = 0, label = "Progress" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { className: "ck-steps", "aria-label": label, children: steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { className: cx2(index < current && "is-done", index === current && "is-current"), "aria-current": index === current ? "step" : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-steps__dot", children: index < current ? "\u2713" : index + 1 }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ck-steps__label", children: step })
  ] }, step)) });
}
function Rating({ value = 0, onChange, label = "Rating", max = 5 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ck-rating", role: onChange ? "radiogroup" : "img", "aria-label": onChange ? label : `${label}: ${value} of ${max}`, children: Array.from({ length: max }, (_, i) => {
    const n = i + 1;
    const star = /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", width: "20", height: "20", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m12 2.8 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L3 9.4l6.2-.9z" }) });
    return onChange ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", role: "radio", "aria-checked": value === n, "aria-label": `${n} of ${max}`, className: cx2(n <= value && "is-on"), onClick: () => onChange(n), children: star }, n) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: cx2(n <= value && "is-on"), children: star }, n);
  }) });
}
