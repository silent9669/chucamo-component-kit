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
  Breadcrumbs: () => Breadcrumbs,
  Button: () => Button,
  Calendar: () => Calendar,
  Card: () => Card,
  Checkbox: () => Checkbox,
  Chip: () => Chip,
  CopyBlock: () => CopyBlock,
  DatePicker: () => DatePicker,
  DateRangePicker: () => DateRangePicker,
  DateTimePicker: () => DateTimePicker,
  Dialog: () => Dialog,
  Divider: () => Divider,
  EmptyState: () => EmptyState,
  ExamHeader: () => ExamHeader,
  ExamNav: () => ExamNav,
  ExamSettings: () => ExamSettings,
  ExamShell: () => ExamShell,
  ExamTimer: () => ExamTimer,
  Field: () => Field,
  FileDrop: () => FileDrop,
  FilterSelect: () => FilterSelect,
  HIGHLIGHT_COLORS: () => HIGHLIGHT_COLORS,
  IconButton: () => IconButton,
  IconTile: () => IconTile,
  IndeterminateBar: () => IndeterminateBar,
  Input: () => Input,
  Kbd: () => Kbd,
  LoadingDots: () => LoadingDots,
  Menu: () => Menu,
  NavTabs: () => NavTabs,
  PRODUCTS: () => PRODUCTS,
  Page: () => Page,
  PageHeader: () => PageHeader,
  PageLoader: () => PageLoader,
  Pagination: () => Pagination,
  PartBanner: () => PartBanner,
  PassagePane: () => PassagePane,
  PlanCard: () => PlanCard,
  ProductMark: () => ProductMark,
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
  formatClock: () => formatClock,
  getThemePreference: () => getThemePreference,
  resolveTheme: () => resolveTheme,
  toISODate: () => toISODate,
  toast: () => toast,
  useCountdown: () => useCountdown,
  useTheme: () => useTheme
});
module.exports = __toCommonJS(index_exports);

// src/core/action.js
var import_react2 = __toESM(require("react"), 1);

// src/core/internal.js
var import_react = __toESM(require("react"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
var cx = (...parts) => parts.filter(Boolean).join(" ");
var COLORS = ["#2563eb", "#60a5fa", "#f59e0b", "#10b981", "#f43f5e", "#a855f7"];
var THEME_KEY = "ck-theme";
var darkQuery = () => typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
var sun = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "4" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" })
] });
var moon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" }) });
var auto = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "4", width: "18", height: "12", rx: "2" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 20h8M12 16v4" })
] });
var searchIcon = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "11", cy: "11", r: "6.5" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m16 16 4.5 4.5" })
] });
var pad2 = (n) => String(n).padStart(2, "0");
var fromISODate = (value) => {
  const [y, m, d] = String(value || "").split("-").map(Number);
  return y && m && d ? new Date(y, m - 1, d) : null;
};
var WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
var alignPop = (root) => requestAnimationFrame(() => {
  const pop = root == null ? void 0 : root.querySelector(".ck-datepicker__pop");
  if (pop && pop.getBoundingClientRect().right > window.innerWidth - 8) pop.classList.add("is-end");
});
var usePopover = () => {
  const [open, setOpen] = (0, import_react.useState)(false);
  const ref = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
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
var reduced = () => {
  var _a;
  return typeof window !== "undefined" && ((_a = window.matchMedia) == null ? void 0 : _a.call(window, "(prefers-reduced-motion: reduce)").matches);
};
var toastListeners = /* @__PURE__ */ new Set();

// src/core/action.js
var import_jsx_runtime2 = require("react/jsx-runtime");
var Button = (0, import_react2.forwardRef)(function Button2({ as: Tag = "button", variant = "primary", size, icon, count, loading = false, className, children, type, disabled, ...props }, ref) {
  const iconOnly = !children && icon;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    Tag,
    {
      ref,
      type: Tag === "button" ? type || "button" : void 0,
      disabled: Tag === "button" ? disabled || loading : void 0,
      "aria-busy": loading || void 0,
      className: cx("ck-btn", `ck-btn--${variant}`, size && `ck-btn--${size}`, iconOnly && "ck-btn--icon", className),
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
function Chip({ selected = false, onClick, icon, count, children, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", "aria-pressed": selected, onClick, className: cx("ck-chip", className), ...props, children: [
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
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { ref: root, className: cx("ck-menu", className), children: [
    import_react2.default.cloneElement(trigger, { "aria-haspopup": "menu", "aria-expanded": open, onClick: () => setOpen(!open) }),
    open && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { role: "menu", "aria-label": label, className: cx("ck-menu__list", `ck-menu__list--${align}`), children: items.map((item, index) => item === "divider" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("hr", { className: "ck-menu__divider" }, index) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "button",
      {
        type: "button",
        role: "menuitem",
        disabled: item.disabled,
        className: cx("ck-menu__item", item.danger && "is-danger"),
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
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: cx("ck-copyblock", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("pre", { style: { maxHeight }, tabIndex: 0, children: text }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: cx("ck-btn ck-btn--sm", copied ? "ck-btn--secondary" : "ck-btn--primary", "ck-copyblock__button"), onClick: copy, "aria-live": "polite", children: copied ? copiedLabel : label })
  ] });
}
function BackLink({ as: Tag = "a", children = "Back", icon, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Tag, { className: cx("ck-back", className), ...props, children: [
    icon || /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m15 18-6-6 6-6" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children })
  ] });
}

// src/core/input.js
var import_react3 = __toESM(require("react"), 1);
var import_jsx_runtime3 = require("react/jsx-runtime");
function Segmented({ options, value, onChange, label, className, renderLink, size }) {
  const ref = (0, import_react3.useRef)(null);
  const [thumb, setThumb] = (0, import_react3.useState)(null);
  (0, import_react3.useLayoutEffect)(() => {
    var _a;
    const active = (_a = ref.current) == null ? void 0 : _a.querySelector('[data-active="true"]');
    if (active) setThumb({ left: active.offsetLeft, width: active.offsetWidth });
  }, [value, options]);
  (0, import_react3.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { ref, role: renderLink ? "navigation" : "radiogroup", "aria-label": label, className: cx("ck-seg", size && `ck-seg--${size}`, className), onKeyDown, children: [
    thumb && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ck-seg__thumb", style: { left: thumb.left, width: thumb.width }, "aria-hidden": "true" }),
    options.map((option) => {
      const active = option.value === value;
      const content = /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
        option.icon,
        option.label,
        option.suffix
      ] });
      if (renderLink) return import_react3.default.cloneElement(renderLink(option, content), { key: option.value, "data-active": active, "aria-current": active ? "page" : void 0 });
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", role: "radio", "aria-checked": active, tabIndex: active ? 0 : -1, "data-active": active, onClick: () => onChange == null ? void 0 : onChange(option.value), ...option.attrs, children: content }, option.value);
    })
  ] });
}
function Field({ label, htmlFor, hint, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ck-field", children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("label", { className: "ck-label", htmlFor, children: label }),
    children,
    hint && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ck-card__sub", children: hint })
  ] });
}
var Input = (0, import_react3.forwardRef)(function Input2({ className, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { ref, className: cx("ck-input", className), ...props });
});
var Textarea = (0, import_react3.forwardRef)(function Textarea2({ className, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("textarea", { ref, className: cx("ck-input", className), ...props });
});
var Select = (0, import_react3.forwardRef)(function Select2({ className, size, children, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("select", { ref, className: cx("ck-input", size && `ck-input--${size}`, className), ...props, children });
});
function Checkbox({ checked = false, indeterminate = false, onChange, label, hint, disabled, className, id, ...props }) {
  const ref = (0, import_react3.useRef)(null);
  (0, import_react3.useEffect)(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: cx("ck-check", disabled && "is-disabled", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { ref, id, type: "checkbox", checked, disabled, onChange: (event) => onChange == null ? void 0 : onChange(event.target.checked, event), ...props }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ck-check__box", "aria-hidden": "true" }),
    (label || hint) && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "ck-check__text", children: [
      label,
      hint && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("small", { children: hint })
    ] })
  ] });
}
function Switch({ checked = false, onChange, label, disabled, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: cx("ck-switch", disabled && "is-disabled", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "checkbox", role: "switch", checked, "aria-checked": checked, disabled, onChange: (event) => onChange == null ? void 0 : onChange(event.target.checked, event), ...props }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ck-switch__track", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {}) }),
    label && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ck-switch__label", children: label })
  ] });
}
function RadioGroup({ name, value, onChange, options, label, variant = "list", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { role: "radiogroup", "aria-label": label, className: cx("ck-radios", `ck-radios--${variant}`, className), children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: cx("ck-radio", option.value === value && "is-checked", option.disabled && "is-disabled"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "radio", name, value: option.value, checked: option.value === value, disabled: option.disabled, onChange: () => onChange == null ? void 0 : onChange(option.value) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ck-radio__dot", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "ck-radio__text", children: [
      option.label,
      option.hint && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("small", { children: option.hint })
    ] })
  ] }, option.value)) });
}
var comboCount = 0;
function SearchField({ value, onChange, onSelect, suggestions, placeholder = "Search", label = "Search", className, renderSuggestion, ...props }) {
  const [open, setOpen] = (0, import_react3.useState)(false);
  const [active, setActive] = (0, import_react3.useState)(-1);
  const [id] = (0, import_react3.useState)(() => `ck-search-${++comboCount}`);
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cx("ck-search", className), children: [
    searchIcon,
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
    value && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "ck-search__clear", "aria-label": "Clear search", onMouseDown: (event) => event.preventDefault(), onClick: () => onChange(""), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M8 8l8 8M16 8l-8 8" }) }) }),
    showList && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ul", { id: `${id}-list`, role: "listbox", className: "ck-search__list", children: list.map((item, index) => {
      var _a, _b;
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "li",
        {
          id: `${id}-${index}`,
          role: "option",
          "aria-selected": index === active,
          className: cx("ck-search__option", index === active && "is-active"),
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
var toISODate = (date) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
function Calendar({ value, onChange, min, max, marks = {}, label = "Calendar", locale, rangeStart, rangeEnd }) {
  const selected = fromISODate(value);
  const [view, setView] = (0, import_react3.useState)(() => {
    const base = selected || /* @__PURE__ */ new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const [focus, setFocus] = (0, import_react3.useState)(() => value || toISODate(/* @__PURE__ */ new Date()));
  const gridRef = (0, import_react3.useRef)(null);
  (0, import_react3.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ck-calendar", role: "group", "aria-label": label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ck-calendar__head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "ck-calendar__nav", "aria-label": "Previous month", onClick: () => shift(-1), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m15 6-6 6 6 6" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { "aria-live": "polite", children: view.toLocaleDateString(locale, { month: "long", year: "numeric" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "ck-calendar__nav", "aria-label": "Next month", onClick: () => shift(1), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m9 6 6 6-6 6" }) }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { ref: gridRef, className: "ck-calendar__grid", role: "grid", children: [
      WEEKDAYS.map((day) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ck-calendar__dow", "aria-hidden": "true", children: day }, day)),
      cells.map((date, index) => {
        if (!date) return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {}, `blank-${index}`);
        const iso = toISODate(date);
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            type: "button",
            "data-day": iso,
            tabIndex: iso === focus ? 0 : -1,
            disabled: disabled(iso),
            "aria-pressed": iso === value || iso === rangeStart || iso === rangeEnd,
            "aria-current": iso === today ? "date" : void 0,
            "aria-label": date.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
            className: cx("ck-calendar__day", (iso === value || iso === rangeStart || iso === rangeEnd) && "is-selected", rangeStart && rangeEnd && iso > rangeStart && iso < rangeEnd && "is-in-range", iso === today && "is-today", marks[iso] && "has-mark"),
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
  const [open, setOpen] = (0, import_react3.useState)(false);
  const ref = (0, import_react3.useRef)(null);
  (0, import_react3.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { ref, className: cx("ck-datepicker", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "ck-input ck-datepicker__button", "aria-haspopup": "dialog", "aria-expanded": open, "aria-label": `${label}: ${date ? date.toLocaleDateString(locale) : "not set"}`, onClick: () => setOpen((value2) => !value2), children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "3.5", y: "5", width: "17", height: "15", rx: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M3.5 10h17M8 3v4M16 3v4" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: date ? "" : "ck-datepicker__placeholder", children: date ? date.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" }) : placeholder })
    ] }),
    clearable && value && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "ck-search__clear", "aria-label": `Clear ${label}`, onClick: () => onChange == null ? void 0 : onChange(""), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M8 8l8 8M16 8l-8 8" }) }) }),
    open && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "ck-datepicker__pop", role: "dialog", "aria-label": label, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Calendar, { value, min, max, locale, label, onChange: (iso) => {
      onChange == null ? void 0 : onChange(iso);
      setOpen(false);
    } }) })
  ] });
}
function DateTimePicker({ value, onChange, min, max, label = "Date and time", locale, className, defaultTime = "23:59", required }) {
  const [date = "", time = ""] = String(value || "").split("T");
  const set = (nextDate, nextTime) => onChange == null ? void 0 : onChange(nextDate ? `${nextDate}T${nextTime || defaultTime}` : "");
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cx("ck-datetime", className), role: "group", "aria-label": label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DatePicker, { value: date, min: min == null ? void 0 : min.slice(0, 10), max: max == null ? void 0 : max.slice(0, 10), locale, label: `${label} date`, onChange: (next) => set(next, time) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "time", className: "ck-input ck-datetime__time", "aria-label": `${label} time`, value: time.slice(0, 5), required, disabled: !date, onChange: (event) => set(date, event.target.value) })
  ] });
}
function DateRangePicker({ value = {}, onChange, min, max, label = "Dates", placeholder = "Any date", locale, className }) {
  const [open, setOpen, ref] = usePopover();
  const [picking, setPicking] = (0, import_react3.useState)(null);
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { ref, className: cx("ck-datepicker ck-daterange", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "ck-input ck-datepicker__button", "aria-haspopup": "dialog", "aria-expanded": open, "aria-label": `${label}: ${from || to ? text : "any"}`, onClick: () => {
      setPicking(null);
      setOpen((current) => !current);
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "3.5", y: "5", width: "17", height: "15", rx: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M3.5 10h17M8 3v4M16 3v4" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: from || to ? "" : "ck-datepicker__placeholder", children: text })
    ] }),
    (from || to) && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "ck-search__clear", "aria-label": `Clear ${label}`, onClick: () => {
      setPicking(null);
      onChange == null ? void 0 : onChange({ from: "", to: "" });
    }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M8 8l8 8M16 8l-8 8" }) }) }),
    open && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ck-datepicker__pop", role: "dialog", "aria-label": label, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "ck-daterange__hint", "aria-live": "polite", children: picking ? "Now pick the end date" : "Pick the start date" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Calendar, { rangeStart: from, rangeEnd: to, min, max, locale, label, onChange: pick })
    ] })
  ] });
}
var FilterSelect = (0, import_react3.forwardRef)(function FilterSelect2({ label, icon, className, children, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: cx("ck-filter", className), children: [
    icon,
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ck-filter__label", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("select", { ref, "aria-label": label, ...props, children })
  ] });
});
function FileDrop({ accept, onFile, onFiles, multiple = false, preview, onClear, label = "Drop a file here or browse", hint, disabled, className }) {
  const [over, setOver] = (0, import_react3.useState)(false);
  const input = (0, import_react3.useRef)(null);
  const take = (files) => {
    if (disabled || !(files == null ? void 0 : files.length)) return;
    if (multiple) onFiles == null ? void 0 : onFiles([...files]);
    else onFile == null ? void 0 : onFile(files[0]);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "div",
    {
      className: cx("ck-filedrop", over && "is-over", preview && "has-preview", className),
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
        preview ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: preview, alt: "", className: "ck-filedrop__preview" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", className: "ck-filedrop__icon", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ck-filedrop__text", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "ck-filedrop__browse", disabled, onClick: () => {
            var _a;
            return (_a = input.current) == null ? void 0 : _a.click();
          }, children: label }),
          hint && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: hint })
        ] }),
        preview && onClear && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "ck-btn ck-btn--secondary ck-btn--sm", onClick: onClear, children: "Remove" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { ref: input, type: "file", accept, multiple, hidden: true, onChange: (event) => {
          take(event.target.files);
          event.target.value = "";
        } })
      ]
    }
  );
}
function Rating({ value = 0, onChange, label = "Rating", max = 5 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "ck-rating", role: onChange ? "radiogroup" : "img", "aria-label": onChange ? label : `${label}: ${value} of ${max}`, children: Array.from({ length: max }, (_, i) => {
    const n = i + 1;
    const star = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 24 24", width: "20", height: "20", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m12 2.8 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L3 9.4l6.2-.9z" }) });
    return onChange ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", role: "radio", "aria-checked": value === n, "aria-label": `${n} of ${max}`, className: cx(n <= value && "is-on"), onClick: () => onChange(n), children: star }, n) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: cx(n <= value && "is-on"), children: star }, n);
  }) });
}

// src/core/layout.js
var import_react4 = __toESM(require("react"), 1);
var import_jsx_runtime4 = require("react/jsx-runtime");
function Card({ as: Tag = "div", interactive = false, pad = true, className, children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Tag, { className: cx("ck-card", pad && "ck-card--pad", interactive && "ck-card--interactive", className), ...props, children });
}
function Page({ width = "default", className, children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: cx("ck-page", `ck-page--${width}`, className), ...props, children });
}
function PageHeader({ title, subtitle, meta, back, actions, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("header", { className: "ck-header", children: [
    back && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ck-header__back", children: back }),
    (title || subtitle || meta) && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "ck-header__titles", children: [
      title && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h1", { children: title }),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "ck-header__sub", children: subtitle }),
      meta && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "ck-header__meta", children: meta })
    ] }),
    actions && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ck-header__actions", children: actions }),
    children
  ] });
}
function Toolbar({ search, filters, actions, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: cx("ck-toolbar", className), role: "toolbar", "aria-orientation": "horizontal", children: [
    search && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ck-toolbar__search", children: search }),
    filters && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ck-toolbar__filters", children: filters }),
    children,
    actions && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ck-toolbar__actions", children: actions })
  ] });
}
function Section({ title, description, actions, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: cx("ck-section", className), children: [
    (title || actions) && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "ck-section__head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        title && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: title }),
        description && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: description })
      ] }),
      actions && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ck-section__actions", children: actions })
    ] }),
    children
  ] });
}
function SelectionBar({ count = 0, noun = "selected", onClear, children, className }) {
  if (!count) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: cx("ck-selbar", className), role: "region", "aria-label": "Selection actions", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("strong", { className: "ck-selbar__count", "aria-live": "polite", children: [
      count,
      " ",
      noun
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ck-selbar__actions", children }),
    onClear && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "ck-btn ck-btn--ghost ck-btn--sm", onClick: onClear, children: "Clear" })
  ] });
}
function Divider({ label }) {
  return label ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ck-divider ck-divider--label", role: "separator", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: label }) }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("hr", { className: "ck-divider" });
}
function Accordion({ items, defaultOpen }) {
  const [open, setOpen] = (0, import_react4.useState)(defaultOpen != null ? defaultOpen : null);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ck-accordion", children: items.map((item) => {
    const isOpen = open === item.id;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: cx("ck-accordion__item", isOpen && "is-open"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { type: "button", "aria-expanded": isOpen, "aria-controls": `ck-acc-${item.id}`, onClick: () => setOpen(isOpen ? null : item.id), children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("svg", { viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "m6 9 6 6 6-6" }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { id: `ck-acc-${item.id}`, className: "ck-accordion__panel", hidden: !isOpen, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { children: item.content }) })
    ] }, item.id);
  }) });
}

// src/core/display.js
var import_react5 = __toESM(require("react"), 1);
var import_jsx_runtime5 = require("react/jsx-runtime");
function IconTile({ icon, tone = "neutral", size = "md", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: cx("ck-icon-tile", `ck-icon-tile--${tone}`, size !== "md" && `ck-icon-tile--${size}`, className), "aria-hidden": "true", children: icon });
}
function Badge({ tone, className, children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: cx("ck-badge", tone && `ck-badge--${tone}`, className), ...props, children });
}
function Stat({ label, value, hint, icon, accent = false, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: cx("ck-stat", accent && "ck-stat--accent", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "ck-stat__label", children: [
      icon,
      label
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { className: "ck-stat__value", children: value }),
    hint && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "ck-stat__hint", children: hint })
  ] });
}
function Progress({ value = 0, max = 100, label }) {
  const percent = max ? Math.max(0, Math.min(100, value / max * 100)) : 0;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "ck-progress", role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { style: { width: `${percent}%` } }) });
}
function Ring({ value = 0, size = 56, children, label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "ck-ring", role: "img", "aria-label": label || `${Math.round(value)}%`, style: { "--value": Math.max(0, Math.min(100, value)), "--size": `${size}px` }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: children != null ? children : `${Math.round(value)}%` }) });
}
function PlanCard({ name, price, period, description, features = [], action, featured = false, badge, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: cx("ck-plan", featured && "is-featured", className), "aria-label": name, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ck-plan__head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { children: name }),
      badge && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "ck-badge ck-badge--accent", children: badge })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "ck-plan__price", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: price }),
      period && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: period })
    ] }),
    description && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "ck-plan__desc", children: description }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ul", { className: "ck-plan__features", children: features.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "m5 12.5 4.5 4.5L19 7.5" }) }),
      feature
    ] }, String(feature))) }),
    action && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "ck-plan__action", children: action })
  ] });
}
function NavTabs({ items = [], current, renderLink, label = "Sections", className }) {
  const link = renderLink || ((item, props) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { href: item.to, ...props }));
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("nav", { className: cx("ck-navtabs", className), "aria-label": label, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ul", { children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: link(item, {
    className: cx("ck-navtabs__item", item.key === current && "is-current"),
    "aria-current": item.key === current ? "page" : void 0,
    children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      item.label,
      item.count ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "ck-navtabs__count", children: item.count }) : null
    ] })
  }) }, item.key)) }) });
}
function Breadcrumbs({ items, label = "Breadcrumb" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("nav", { "aria-label": label, className: "ck-crumbs", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ol", { children: items.map((item, index) => {
    const last = index === items.length - 1;
    const { label: text, as: Tag = "a", ...props } = item;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: last ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { "aria-current": "page", children: text }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Tag, { ...props, children: text }) }, index);
  }) }) });
}
function Pagination({ page, pages, onChange, label = "Pages" }) {
  if (pages <= 1) return null;
  const list = [...new Set([1, page - 1, page, page + 1, pages].filter((n) => n >= 1 && n <= pages))].sort((a, b) => a - b);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("nav", { "aria-label": label, className: "ck-pages", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", disabled: page <= 1, onClick: () => onChange(page - 1), "aria-label": "Previous page", children: "\u2039" }),
    list.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_react5.default.Fragment, { children: [
      i > 0 && n - list[i - 1] > 1 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { "aria-hidden": "true", children: "\u2026" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", "aria-current": n === page ? "page" : void 0, onClick: () => onChange(n), children: n })
    ] }, n)),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", disabled: page >= pages, onClick: () => onChange(page + 1), "aria-label": "Next page", children: "\u203A" })
  ] });
}
function Avatar({ name = "", src, size = 32, className }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join("");
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: cx("ck-avatar", className), style: { width: size, height: size, fontSize: size * 0.4 }, "aria-label": name || void 0, role: name ? "img" : void 0, children: src ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("img", { src, alt: "" }) : initials });
}
function Kbd({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("kbd", { className: "ck-kbd", children });
}
function Table({ columns, rows, rowKey = (row) => row.id, empty = "Nothing here yet.", caption }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "ck-table-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("table", { className: "ck-table", children: [
    caption && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("caption", { children: caption }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("tr", { children: columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { scope: "col", style: { textAlign: column.align }, children: column.label }, column.key)) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("tbody", { children: rows.length ? rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("tr", { children: columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { style: { textAlign: column.align }, children: column.render ? column.render(row, index) : row[column.key] }, column.key)) }, rowKey(row, index))) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { colSpan: columns.length, className: "ck-table__empty", children: empty }) }) })
  ] }) });
}
function Steps({ steps, current = 0, label = "Progress" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ol", { className: "ck-steps", "aria-label": label, children: steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { className: cx(index < current && "is-done", index === current && "is-current"), "aria-current": index === current ? "step" : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "ck-steps__dot", children: index < current ? "\u2713" : index + 1 }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "ck-steps__label", children: step })
  ] }, step)) });
}

// src/core/feedback.js
var import_react6 = __toESM(require("react"), 1);
var import_jsx_runtime6 = require("react/jsx-runtime");
function EmptyState({ icon, title, children, action }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "ck-empty", children: [
    icon && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "ck-empty__icon", "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { children: title }),
    children && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children }),
    action
  ] });
}
function Skeleton({ height = 16, width = "100%", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: cx("ck-skeleton", className), style: { height, width }, "aria-hidden": "true" });
}
function Alert({ tone = "info", title, icon, children, action, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { role: tone === "danger" ? "alert" : "status", className: cx("ck-alert", `ck-alert--${tone}`, className), children: [
    icon && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "ck-alert__icon", "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "ck-alert__text", children: [
      title && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: title }),
      children
    ] }),
    action
  ] });
}
function Spinner({ size = 18, label = "Loading" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "ck-spinner ck-spinner--standalone", style: { width: size, height: size }, role: "status", "aria-label": label });
}
function PageLoader({ src, label = "Loading", size = 154, fullScreen = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: cx("ck-page-loader", fullScreen && "ck-page-loader--full"), role: "status", children: [
    src ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("img", { src, width: size, height: Math.round(size * 1.11), alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "ck-spinner ck-spinner--standalone", style: { width: 40, height: 40 } }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "ck-sr", children: label })
  ] });
}
function LoadingDots({ label = "Loading" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "ck-dots", role: "status", "aria-label": label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", {}),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", {}),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", {})
  ] });
}
function IndeterminateBar({ label = "Loading" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "ck-indeterminate", role: "progressbar", "aria-label": label, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", {}) });
}
function SkeletonText({ lines = 3 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "ck-skeleton-text", "aria-hidden": "true", children: Array.from({ length: lines }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "ck-skeleton", style: { height: 12, width: i === lines - 1 ? "62%" : "100%" } }, i)) });
}
function SkeletonCard() {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "ck-card ck-card--pad ck-skeleton-card", "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "ck-skeleton", style: { width: 36, height: 36, borderRadius: 10 } }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: { flex: 1, display: "grid", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "ck-skeleton", style: { height: 14, width: "55%" } }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "ck-skeleton", style: { height: 12, width: "85%" } })
    ] })
  ] });
}
var toastId = 0;
function toast(input) {
  const item = typeof input === "string" ? { title: input } : input;
  const next = { id: ++toastId, tone: "info", duration: 4e3, ...item };
  toastListeners.forEach((listener) => listener(next));
  return next.id;
}
function Toaster() {
  const [items, setItems] = (0, import_react6.useState)([]);
  (0, import_react6.useEffect)(() => {
    const add = (item) => {
      setItems((list) => [...list.slice(-2), item]);
      setTimeout(() => setItems((list) => list.filter((other) => other.id !== item.id)), item.duration);
    };
    toastListeners.add(add);
    return () => toastListeners.delete(add);
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "ck ck-toaster", "aria-live": "polite", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: cx("ck-toast", `ck-toast--${item.tone}`), role: "status", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "ck-toast__dot", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "ck-toast__text", children: item.title }),
    item.action
  ] }, item.id)) });
}

// src/core/overlay.js
var import_react7 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");
var import_jsx_runtime7 = require("react/jsx-runtime");
function SlideOver({ open, title, onClose, footer, children, label }) {
  const ref = (0, import_react7.useRef)(null);
  (0, import_react7.useEffect)(() => {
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
  return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "ck-panel-backdrop", onClick: onClose, "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("aside", { ref, tabIndex: -1, role: "dialog", "aria-modal": "true", "aria-label": label || (typeof title === "string" ? title : void 0), className: "ck ck-panel", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "ck-panel__head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconButton, { label: "Close", onClick: onClose, icon: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M18 6 6 18M6 6l12 12" }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "ck-panel__body", children }),
      footer && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "ck-panel__foot", children: footer })
    ] })
  ] }), document.body);
}
function Tooltip({ label, children, side = "top" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: cx("ck-tooltip", `ck-tooltip--${side}`), "data-tip": label, children });
}
var dialogCount = 0;
function Dialog({ open, title, description, onClose, footer, children, tone, size = "sm", closeLabel = "Close" }) {
  const ref = (0, import_react7.useRef)(null);
  const [id] = (0, import_react7.useState)(() => `ck-dialog-${++dialogCount}`);
  (0, import_react7.useEffect)(() => {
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
  return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "ck ck-dialog-root", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "ck-dialog__backdrop", onClick: onClose }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { ref, role: tone === "danger" ? "alertdialog" : "dialog", "aria-modal": "true", "aria-labelledby": `${id}-title`, "aria-describedby": description ? `${id}-desc` : void 0, className: cx("ck-dialog", `ck-dialog--${size}`), children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("header", { className: "ck-dialog__head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { id: `${id}-title`, children: title }),
          description && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { id: `${id}-desc`, className: "ck-dialog__desc", children: description })
        ] }),
        size !== "sm" && onClose && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "ck-dialog__close", "aria-label": closeLabel, onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M6 6l12 12M18 6 6 18" }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "ck-dialog__body", children }),
      footer && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("footer", { className: "ck-dialog__footer", children: footer })
    ] })
  ] }), document.body);
}

// src/core/theme.js
var import_react8 = __toESM(require("react"), 1);
var import_jsx_runtime8 = require("react/jsx-runtime");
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
  const [preference, setPreference] = (0, import_react8.useState)(getThemePreference);
  const [resolved, setResolved] = (0, import_react8.useState)(() => resolveTheme(preference));
  (0, import_react8.useEffect)(() => {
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
function ThemeSwitch({ value, onChange, compact = false, className }) {
  const options = [["light", "Light", sun], ["dark", "Dark", moon], ["system", "System", auto]].map(([key, label, icon]) => ({ value: key, label: compact ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "ck-sr", children: label }) : label, icon }));
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Segmented, { label: "Appearance", className: cx("ck-theme", className), value, onChange, options });
}
var PRODUCTS = [{ value: "sat", label: "SAT" }, { value: "ielts", label: "IELTS" }];
function applyProduct(product = "sat", root = typeof document !== "undefined" ? document.documentElement : null) {
  const value = PRODUCTS.some((p) => p.value === product) ? product : "sat";
  if (root) root.dataset.product = value;
  return value;
}
function ProductSwitch({ value = "sat", onChange, label = "Product", options = PRODUCTS, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: cx("ck-product-switch", className), "data-product": value, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Segmented, { label, value, onChange, options }) });
}
function ProductMark({ product, className }) {
  const value = product || typeof document !== "undefined" && document.documentElement.dataset.product || "sat";
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: cx("ck-product-mark", className), "data-product": product || void 0, children: (PRODUCTS.find((p) => p.value === value) || PRODUCTS[0]).label });
}

// src/core/motion.js
var import_react9 = __toESM(require("react"), 1);
var import_jsx_runtime9 = require("react/jsx-runtime");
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
function AnimatedNumber({ value = 0, duration = 700, format = (n) => Math.round(n).toLocaleString() }) {
  const [shown, setShown] = (0, import_react9.useState)(reduced() ? value : 0);
  const from = (0, import_react9.useRef)(0);
  (0, import_react9.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "ck-number", children: format(shown) });
}
function Reveal({ as: Tag = "div", delay = 0, className, children, ...props }) {
  const ref = (0, import_react9.useRef)(null);
  const [seen, setSeen] = (0, import_react9.useState)(false);
  (0, import_react9.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Tag, { ref, className: cx("ck-reveal", seen && "is-in", className), style: { transitionDelay: `${delay}ms` }, ...props, children });
}

// src/exam/index.js
var import_react10 = __toESM(require("react"), 1);
var import_jsx_runtime10 = require("react/jsx-runtime");
function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor(s % 3600 / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}
function useCountdown(endsAt, onExpire) {
  const [now, setNow] = (0, import_react10.useState)(() => Date.now());
  const expireRef = (0, import_react10.useRef)(onExpire);
  const firedRef = (0, import_react10.useRef)(false);
  expireRef.current = onExpire;
  (0, import_react10.useEffect)(() => {
    firedRef.current = false;
    if (!endsAt) return void 0;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [endsAt]);
  const left = endsAt ? Math.max(0, Math.ceil((endsAt - now) / 1e3)) : null;
  (0, import_react10.useEffect)(() => {
    var _a;
    if (left === 0 && !firedRef.current) {
      firedRef.current = true;
      (_a = expireRef.current) == null ? void 0 : _a.call(expireRef);
    }
  }, [left]);
  return left;
}
var minutesLeft = (s) => s == null ? "" : s >= 60 ? `${Math.ceil(s / 60)} minutes left` : `${s} seconds left`;
function ExamTimer({ seconds, warnAt = 300, flashAt = [], display = "clock", hideable = true, label = "Time remaining", hideLabel = "Hide", showLabel = "Show", className }) {
  const [hidden, setHidden] = (0, import_react10.useState)(false);
  const warn = seconds != null && seconds <= warnAt;
  const flash = seconds != null && flashAt.some((at) => seconds <= at && seconds > at - 10);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: cx("ck-exam-timer", `ck-exam-timer--${display}`, warn && "is-warn", flash && "is-flash", hidden && "is-hidden", className), children: [
    display === "minutes" && !hidden && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("svg", { className: "ck-exam-timer__icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("circle", { cx: "12", cy: "13", r: "8" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M12 9v4l2.5 2M9 2h6" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { role: "timer", "aria-label": label, className: "ck-exam-timer__value", children: hidden ? "" : display === "minutes" ? minutesLeft(seconds) : formatClock(seconds) }),
    hideable && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "ck-exam-timer__toggle", onClick: () => setHidden((value) => !value), children: hidden ? showLabel : hideLabel })
  ] });
}
function ExamShell({ layout = "sat", textSize = "md", contrast = "standard", header, footer, hidden = false, onResume, labels = {}, className, children }) {
  const t = { hidden: "Your screen is hidden", resume: "Resume test", ...labels };
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: cx("ck-exam", `ck-exam--${layout}`, `ck-exam--text-${textSize}`, contrast !== "standard" && `ck-exam--${contrast}`, className), "data-exam-layout": layout, children: [
    header && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("header", { className: "ck-exam__head", children: header }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("main", { className: "ck-exam__body", inert: hidden ? true : void 0, children }),
    footer && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("footer", { className: "ck-exam__foot", inert: hidden ? true : void 0, children: footer }),
    hidden && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ck-exam__cover", role: "dialog", "aria-modal": "true", "aria-label": t.hidden, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: t.hidden }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "ck-btn ck-btn--primary", onClick: onResume, autoFocus: true, children: t.resume })
    ] })
  ] });
}
function ExamHeader({ title, subtitle, timer, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ck-exam-header", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ck-exam-header__titles", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { children: title }),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: subtitle })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ck-exam-header__timer", children: timer }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ck-exam-header__tools", children })
  ] });
}
var TEXT_SIZES = [{ value: "xs", label: "Smallest" }, { value: "sm", label: "Small" }, { value: "md", label: "Standard" }, { value: "lg", label: "Large" }, { value: "xl", label: "Largest" }];
var CONTRASTS = [{ value: "standard", label: "Standard" }, { value: "cream", label: "Cream" }, { value: "white-on-black", label: "White on black" }, { value: "yellow-on-black", label: "Yellow on black" }];
function ExamSettings({ textSize = "md", onTextSize, contrast = "standard", onContrast, compact = false, label = "Settings", textLabel = "Text size", contrastLabel = "Colours", className }) {
  const [open, setOpen] = (0, import_react10.useState)(false);
  const root = (0, import_react10.useRef)(null);
  const size = Math.max(0, TEXT_SIZES.findIndex((option) => option.value === textSize));
  (0, import_react10.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { ref: root, className: cx("ck-exam-settings", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: cx("ck-exam-tool", compact && "ck-exam-tool--icon"), "aria-expanded": open, "aria-label": compact ? label : void 0, title: compact ? label : void 0, onClick: () => setOpen(!open), children: compact ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M4 6h16M4 12h16M4 18h16" }) }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M4 7h10M18 7h2M4 17h4M12 17h8" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("circle", { cx: "16", cy: "7", r: "2" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("circle", { cx: "10", cy: "17", r: "2" })
      ] }),
      label
    ] }) }),
    open && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ck-exam-settings__panel", role: "dialog", "aria-label": label, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
          textLabel,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: TEXT_SIZES[size].label })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ck-exam-settings__size", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { "aria-hidden": "true", children: "A" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            "input",
            {
              type: "range",
              min: "0",
              max: TEXT_SIZES.length - 1,
              step: "1",
              value: size,
              "aria-label": textLabel,
              "aria-valuetext": TEXT_SIZES[size].label,
              onChange: (event) => onTextSize == null ? void 0 : onTextSize(TEXT_SIZES[Number(event.target.value)].value)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { "aria-hidden": "true", children: "A" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: contrastLabel }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ck-exam-settings__themes", role: "radiogroup", "aria-label": contrastLabel, children: CONTRASTS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
          "button",
          {
            type: "button",
            role: "radio",
            "aria-checked": contrast === option.value,
            className: `ck-exam-theme ck-exam-theme--${option.value}`,
            onClick: () => onContrast == null ? void 0 : onContrast(option.value),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("i", { "aria-hidden": "true", children: "Aa" }),
              option.label
            ]
          },
          option.value
        )) })
      ] })
    ] })
  ] });
}
function ExamNav({ onPrev, onNext, prevDisabled, nextDisabled, onSubmit, labels = {}, className }) {
  const t = { prev: "Previous question", next: "Next question", submit: "Submit", ...labels };
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: cx("ck-exam-nav", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "ck-exam-nav__arrow", "aria-label": t.prev, title: t.prev, disabled: prevDisabled, onClick: onPrev, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M15 5l-7 7 7 7" }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "ck-exam-nav__arrow", "aria-label": t.next, title: t.next, disabled: nextDisabled, onClick: onNext, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M9 5l7 7-7 7" }) }) }),
    onSubmit && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: "ck-exam-nav__submit", onClick: onSubmit, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M5 12.5l4.5 4.5L19 7.5" }) }),
      t.submit
    ] })
  ] });
}
function PartBanner({ title, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ck-part-banner", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { children: title }),
    children && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children })
  ] });
}
function SplitPane({ start, end, defaultRatio = 0.5, min = 0.25, label = "Resize panes", className }) {
  const [ratio, setRatio] = (0, import_react10.useState)(defaultRatio);
  const ref = (0, import_react10.useRef)(null);
  const clamp = (0, import_react10.useCallback)((value) => Math.min(1 - min, Math.max(min, value)), [min]);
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
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { ref, className: cx("ck-split", className), style: { "--ck-split": `${ratio * 100}%` }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ck-split__pane", children: start }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("i", {})
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ck-split__pane", children: end })
  ] });
}
var textNodesIn = (root, range) => {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) if (node.nodeValue.trim() && (!range || range.intersectsNode(node))) nodes.push(node);
  return nodes;
};
function wrapRange(root, range, className) {
  const marks = [];
  for (const node of textNodesIn(root, range)) {
    let target = node;
    const start = node === range.startContainer ? range.startOffset : 0;
    const end = node === range.endContainer ? range.endOffset : node.nodeValue.length;
    if (end <= start) continue;
    if (end < target.nodeValue.length) target.splitText(end);
    if (start > 0) target = target.splitText(start);
    const mark = document.createElement("mark");
    mark.className = className;
    target.parentNode.insertBefore(mark, target);
    mark.appendChild(target);
    marks.push(mark);
  }
  return marks;
}
var unwrap = (mark) => {
  const parent = mark.parentNode;
  while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
  parent.removeChild(mark);
  parent.normalize();
};
function findText(root, quote) {
  const norm = (ch) => ch.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').toLowerCase();
  const map = [];
  let text = "";
  for (const node of textNodesIn(root)) {
    for (let i = 0; i < node.nodeValue.length; i++) {
      const ch = node.nodeValue[i];
      if (/\s/.test(ch)) {
        if (text && !text.endsWith(" ")) {
          text += " ";
          map.push([node, i]);
        }
        continue;
      }
      text += norm(ch);
      map.push([node, i]);
    }
    if (text && !text.endsWith(" ")) {
      text += " ";
      map.push([node, node.nodeValue.length]);
    }
  }
  const needle = norm(String(quote).replace(/\s+/g, " ").trim());
  const at = needle ? text.indexOf(needle) : -1;
  if (at < 0) return null;
  const range = document.createRange();
  const [startNode, startOffset] = map[at];
  const [endNode, endOffset] = map[at + needle.length - 1];
  range.setStart(startNode, startOffset);
  range.setEnd(endNode, endOffset + 1);
  return range;
}
var serialise = (body) => {
  const copy = body.cloneNode(true);
  copy.querySelectorAll("mark.ck-evidence").forEach(unwrap);
  return copy.innerHTML;
};
var HIGHLIGHT_COLORS = ["yellow", "green", "blue", "pink", "orange"];
var HL_NAMES = { yellow: "Yellow", green: "Green", blue: "Blue", pink: "Pink", orange: "Orange" };
var colourOf = (mark) => HIGHLIGHT_COLORS.find((c) => mark.classList.contains(`ck-hl--${c}`)) || "yellow";
var piecesOf = (root, mark) => mark.dataset.hl ? [...root.querySelectorAll(`mark.ck-hl[data-hl="${mark.dataset.hl}"]`)] : [mark];
var paint = (marks, colour) => marks.forEach((m) => {
  HIGHLIGHT_COLORS.forEach((c) => m.classList.remove(`ck-hl--${c}`));
  m.classList.add(`ck-hl--${colour}`);
});
function PassagePane({ title, subtitle, html, highlightable = false, onHighlightChange, evidence, colors = HIGHLIGHT_COLORS, labels = {}, className, children }) {
  const t = { highlight: "Highlight", clear: "Clear", notFound: "This part of the text could not be found.", ...HL_NAMES, ...labels };
  const article = (0, import_react10.useRef)(null);
  const body = (0, import_react10.useRef)(null);
  const [bar, setBar] = (0, import_react10.useState)(null);
  const [missing, setMissing] = (0, import_react10.useState)(false);
  const inner = (0, import_react10.useMemo)(() => html != null ? { __html: html } : null, [html]);
  (0, import_react10.useLayoutEffect)(() => {
    const root = body.current;
    if (!root) return;
    root.querySelectorAll("mark.ck-evidence").forEach(unwrap);
    setMissing(false);
    if (!evidence) return;
    const range = findText(root, evidence);
    if (!range) {
      setMissing(true);
      return;
    }
    const [first] = wrapRange(root, range, "ck-evidence");
    first == null ? void 0 : first.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [evidence, html]);
  const place = (rect) => {
    const box = article.current.getBoundingClientRect();
    return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top };
  };
  const openBar = (event) => {
    var _a, _b;
    if (!highlightable) return false;
    const mark = (_b = (_a = event.target).closest) == null ? void 0 : _b.call(_a, "mark.ck-hl");
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed && body.current.contains(selection.anchorNode)) {
      const range = selection.getRangeAt(0);
      setBar({ ...place(range.getBoundingClientRect()), range: range.cloneRange() });
      return true;
    }
    if (mark) {
      setBar({ ...place(mark.getBoundingClientRect()), mark, colour: colourOf(mark) });
      return true;
    }
    setBar(null);
    return false;
  };
  const onMouseUp = (event) => {
    if (event.button === 0) openBar(event);
  };
  const onContextMenu = (event) => {
    if (openBar(event)) event.preventDefault();
  };
  const commit = () => {
    var _a;
    setBar(null);
    (_a = window.getSelection()) == null ? void 0 : _a.removeAllRanges();
    onHighlightChange == null ? void 0 : onHighlightChange(serialise(body.current));
  };
  const highlight = (colour) => {
    if (bar.mark) paint(piecesOf(body.current, bar.mark), colour);
    else {
      const marks = wrapRange(body.current, bar.range, "ck-hl");
      const id = Math.random().toString(36).slice(2, 9);
      marks.forEach((m) => {
        m.dataset.hl = id;
      });
      paint(marks, colour);
    }
    commit();
  };
  const clear = () => {
    const marks = bar.mark ? piecesOf(body.current, bar.mark) : [...body.current.querySelectorAll("mark.ck-hl")].filter((m) => bar.range.intersectsNode(m));
    marks.forEach(unwrap);
    commit();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("article", { ref: article, className: cx("ck-passage", className), children: [
    title && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { className: "ck-passage__title", children: title }),
    subtitle && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "ck-passage__sub", children: subtitle }),
    missing && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "ck-passage__missing", role: "status", children: t.notFound }),
    inner ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { ref: body, className: "ck-passage__body", onMouseUp, onContextMenu, dangerouslySetInnerHTML: inner }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { ref: body, className: "ck-passage__body", onMouseUp, onContextMenu, children }),
    bar && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ck-hl-bar", style: { left: bar.x, top: bar.y }, role: "toolbar", "aria-label": t.highlight, onMouseDown: (event) => event.preventDefault(), children: [
      colors.map((colour) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: `ck-hl-bar__swatch ck-hl--${colour}`, "aria-label": `${t.highlight} ${t[colour] || colour}`, "aria-pressed": bar.colour === colour, onClick: () => highlight(colour) }, colour)),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "ck-hl-bar__clear", onClick: clear, children: t.clear })
    ] })
  ] });
}
function AudioPlayer({ src, mode = "review", compact = false, startAt = 0, autoPlay = false, onEnded, onProgress, label = "Audio", playLabel = "Play", pauseLabel = "Pause", className }) {
  const ref = (0, import_react10.useRef)(null);
  const [playing, setPlaying] = (0, import_react10.useState)(false);
  const [started, setStarted] = (0, import_react10.useState)(false);
  const [time, setTime] = (0, import_react10.useState)(0);
  const [duration, setDuration] = (0, import_react10.useState)(0);
  const [volume, setVolume] = (0, import_react10.useState)(1);
  const exam = mode === "exam";
  (0, import_react10.useEffect)(() => {
    const audio = ref.current;
    if (!audio) return void 0;
    const onMeta = () => {
      setDuration(audio.duration || 0);
      if (startAt) audio.currentTime = startAt;
    };
    audio.addEventListener("loadedmetadata", onMeta);
    return () => audio.removeEventListener("loadedmetadata", onMeta);
  }, [src, startAt]);
  (0, import_react10.useEffect)(() => {
    if (ref.current) ref.current.volume = volume;
  }, [volume]);
  (0, import_react10.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: cx("ck-audio", exam && "ck-audio--exam", compact && "ck-audio--compact", compact && started && "is-started", className), role: "group", "aria-label": label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "ck-audio__play", onClick: toggle, disabled: exam && started, "aria-label": playing ? pauseLabel : playLabel, children: playing ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("svg", { viewBox: "0 0 24 24", fill: "currentColor", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("rect", { x: "6", y: "5", width: "4", height: "14", rx: "1" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("rect", { x: "14", y: "5", width: "4", height: "14", rx: "1" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("svg", { viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" }) }) }),
    exam ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ck-audio__track", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("i", { style: { width: `${duration ? time / duration * 100 : 0}%` } }) }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("input", { type: "range", className: "ck-audio__seek", "aria-label": "Seek", min: 0, max: duration || 0, step: 0.1, value: time, onChange: (event) => {
      ref.current.currentTime = Number(event.target.value);
    } }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "ck-audio__time", children: [
      formatClock(time),
      " / ",
      formatClock(duration)
    ] }),
    compact && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("svg", { className: "ck-audio__speaker", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M11 5 6 9H3v6h3l5 4V5Z" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("input", { type: "range", className: "ck-audio__volume", "aria-label": "Volume", min: 0, max: 1, step: 0.05, value: volume, onChange: (event) => setVolume(Number(event.target.value)) })
  ] });
}
function QuestionPalette({ parts = [], currentId, onSelect, label = "Questions", ofLabel = "of", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("nav", { className: cx("ck-palette", className), "aria-label": label, children: parts.map((part) => {
    const isCurrent = part.items.some((item) => item.id === currentId);
    const answered = part.items.filter((item) => item.status ? item.status === "correct" : item.answered).length;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: cx("ck-palette__part", isCurrent && "is-current"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: "ck-palette__label", onClick: () => part.items[0] && (onSelect == null ? void 0 : onSelect(part.items[0].id)), children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { children: part.label }),
        !isCurrent && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
          answered,
          " ",
          ofLabel,
          " ",
          part.items.length
        ] })
      ] }),
      isCurrent && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ol", { className: "ck-palette__items", children: part.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        "button",
        {
          type: "button",
          onClick: () => onSelect == null ? void 0 : onSelect(item.id),
          "aria-current": item.id === currentId ? "step" : void 0,
          "aria-label": `Question ${item.label}${item.status ? `, ${item.status}` : item.answered ? ", answered" : ""}${item.flagged ? ", marked for review" : ""}`,
          className: cx("ck-palette__item", item.answered && "is-answered", item.flagged && "is-flagged", item.status && `is-${item.status}`),
          children: item.label
        }
      ) }, item.id)) })
    ] }, part.label);
  }) });
}
function QuestionGrid({ items = [], currentId, onSelect, label = "Questions", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ol", { className: cx("ck-qgrid", className), "aria-label": label, children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
function ReviewToggle({ flagged = false, onChange, label = "Mark for review", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { type: "button", "aria-pressed": flagged, className: cx("ck-review-toggle", className), onClick: () => onChange == null ? void 0 : onChange(!flagged), children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("svg", { viewBox: "0 0 24 24", fill: flagged ? "currentColor" : "none", stroke: "currentColor", strokeWidth: "2", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: "M6 21V4h11l-2 4 2 4H6" }) }),
    label
  ] });
}
function QuestionGroup({ range, instructions, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: cx("ck-qgroup", className), children: [
    range && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "ck-qgroup__range", children: range }),
    instructions && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ck-qgroup__instructions", children: instructions }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ck-qgroup__items", children })
  ] });
}
function QuestionItem({ id, number, prompt, active = false, status, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { id, className: cx("ck-qitem", active && "is-active", status && `is-${status}`, className), children: [
    number != null && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "ck-qitem__num", children: number }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ck-qitem__main", children: [
      prompt && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ck-qitem__prompt", children: prompt }),
      children
    ] })
  ] });
}
