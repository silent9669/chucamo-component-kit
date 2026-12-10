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
  Field: () => Field,
  FileDrop: () => FileDrop,
  FilterSelect: () => FilterSelect,
  IconButton: () => IconButton,
  IconTile: () => IconTile,
  IndeterminateBar: () => IndeterminateBar,
  Input: () => Input,
  Kbd: () => Kbd,
  LoadingDots: () => LoadingDots,
  Menu: () => Menu,
  Page: () => Page,
  PageHeader: () => PageHeader,
  PageLoader: () => PageLoader,
  Pagination: () => Pagination,
  PlanCard: () => PlanCard,
  Progress: () => Progress,
  RadioGroup: () => RadioGroup,
  Rating: () => Rating,
  Reveal: () => Reveal,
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
  Stat: () => Stat,
  Steps: () => Steps,
  Switch: () => Switch,
  Table: () => Table,
  Textarea: () => Textarea,
  ThemeSwitch: () => ThemeSwitch,
  Toaster: () => Toaster,
  Toolbar: () => Toolbar,
  Tooltip: () => Tooltip,
  applyTheme: () => applyTheme,
  burst: () => burst,
  getThemePreference: () => getThemePreference,
  resolveTheme: () => resolveTheme,
  toISODate: () => toISODate,
  toast: () => toast,
  useTheme: () => useTheme
});
module.exports = __toCommonJS(index_exports);
var import_react = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");
var import_jsx_runtime = require("react/jsx-runtime");
var cx = (...parts) => parts.filter(Boolean).join(" ");
var Button = (0, import_react.forwardRef)(function Button2({ as: Tag = "button", variant = "primary", size, icon, count, loading = false, className, children, type, disabled, ...props }, ref) {
  const iconOnly = !children && icon;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    Tag,
    {
      ref,
      type: Tag === "button" ? type || "button" : void 0,
      disabled: Tag === "button" ? disabled || loading : void 0,
      "aria-busy": loading || void 0,
      className: cx("ck-btn", `ck-btn--${variant}`, size && `ck-btn--${size}`, iconOnly && "ck-btn--icon", className),
      ...props,
      children: [
        loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-spinner", "aria-hidden": "true" }) : icon,
        children,
        count != null && count !== 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-btn__count", children: count })
      ]
    }
  );
});
function IconButton({ label, icon, variant = "ghost", size = "sm", ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, { variant, size, icon, "aria-label": label, title: label, ...props });
}
function Card({ as: Tag = "div", interactive = false, pad = true, className, children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: cx("ck-card", pad && "ck-card--pad", interactive && "ck-card--interactive", className), ...props, children });
}
function IconTile({ icon, tone = "neutral", size = "md", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx("ck-icon-tile", `ck-icon-tile--${tone}`, size !== "md" && `ck-icon-tile--${size}`, className), "aria-hidden": "true", children: icon });
}
function Segmented({ options, value, onChange, label, className, renderLink, size }) {
  const ref = (0, import_react.useRef)(null);
  const [thumb, setThumb] = (0, import_react.useState)(null);
  (0, import_react.useLayoutEffect)(() => {
    var _a;
    const active = (_a = ref.current) == null ? void 0 : _a.querySelector('[data-active="true"]');
    if (active) setThumb({ left: active.offsetLeft, width: active.offsetWidth });
  }, [value, options]);
  (0, import_react.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref, role: renderLink ? "navigation" : "radiogroup", "aria-label": label, className: cx("ck-seg", size && `ck-seg--${size}`, className), onKeyDown, children: [
    thumb && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-seg__thumb", style: { left: thumb.left, width: thumb.width }, "aria-hidden": "true" }),
    options.map((option) => {
      const active = option.value === value;
      const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        option.icon,
        option.label,
        option.suffix
      ] });
      if (renderLink) return import_react.default.cloneElement(renderLink(option, content), { key: option.value, "data-active": active, "aria-current": active ? "page" : void 0 });
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", role: "radio", "aria-checked": active, tabIndex: active ? 0 : -1, "data-active": active, onClick: () => onChange == null ? void 0 : onChange(option.value), ...option.attrs, children: content }, option.value);
    })
  ] });
}
function Field({ label, htmlFor, hint, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-field", children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "ck-label", htmlFor, children: label }),
    children,
    hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-card__sub", children: hint })
  ] });
}
var Input = (0, import_react.forwardRef)(function Input2({ className, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ref, className: cx("ck-input", className), ...props });
});
var Textarea = (0, import_react.forwardRef)(function Textarea2({ className, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { ref, className: cx("ck-input", className), ...props });
});
var Select = (0, import_react.forwardRef)(function Select2({ className, size, children, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", { ref, className: cx("ck-input", size && `ck-input--${size}`, className), ...props, children });
});
function Badge({ tone, className, children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx("ck-badge", tone && `ck-badge--${tone}`, className), ...props, children });
}
function Stat({ label, value, hint, icon, accent = false, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-stat", accent && "ck-stat--accent", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ck-stat__label", children: [
      icon,
      label
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { className: "ck-stat__value", children: value }),
    hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-stat__hint", children: hint })
  ] });
}
function Progress({ value = 0, max = 100, label }) {
  const percent = max ? Math.max(0, Math.min(100, value / max * 100)) : 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-progress", role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: `${percent}%` } }) });
}
function Ring({ value = 0, size = 56, children, label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-ring", role: "img", "aria-label": label || `${Math.round(value)}%`, style: { "--value": Math.max(0, Math.min(100, value)), "--size": `${size}px` }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: children != null ? children : `${Math.round(value)}%` }) });
}
function EmptyState({ icon, title, children, action }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-empty", children: [
    icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-empty__icon", "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
    children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children }),
    action
  ] });
}
function Skeleton({ height = 16, width = "100%", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cx("ck-skeleton", className), style: { height, width }, "aria-hidden": "true" });
}
function Page({ width = "default", className, children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cx("ck-page", `ck-page--${width}`, className), ...props, children });
}
function PageHeader({ title, subtitle, meta, back, actions, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "ck-header", children: [
    back && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-header__back", children: back }),
    (title || subtitle || meta) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-header__titles", children: [
      title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "ck-header__sub", children: subtitle }),
      meta && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "ck-header__meta", children: meta })
    ] }),
    actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-header__actions", children: actions }),
    children
  ] });
}
function Toolbar({ search, filters, actions, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-toolbar", className), role: "toolbar", "aria-orientation": "horizontal", children: [
    search && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-toolbar__search", children: search }),
    filters && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-toolbar__filters", children: filters }),
    children,
    actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-toolbar__actions", children: actions })
  ] });
}
function Section({ title, description, actions, className, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: cx("ck-section", className), children: [
    (title || actions) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-section__head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }),
        description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })
      ] }),
      actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-section__actions", children: actions })
    ] }),
    children
  ] });
}
function SlideOver({ open, title, onClose, footer, children, label }) {
  const ref = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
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
  return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-panel-backdrop", onClick: onClose, "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { ref, tabIndex: -1, role: "dialog", "aria-modal": "true", "aria-label": label || (typeof title === "string" ? title : void 0), className: "ck ck-panel", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-panel__head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, { label: "Close", onClick: onClose, icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18 6 6 18M6 6l12 12" }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-panel__body", children }),
      footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-panel__foot", children: footer })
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
  const [preference, setPreference] = (0, import_react.useState)(getThemePreference);
  const [resolved, setResolved] = (0, import_react.useState)(() => resolveTheme(preference));
  (0, import_react.useEffect)(() => {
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
var sun = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "4" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" })
] });
var moon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" }) });
var auto = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "4", width: "18", height: "12", rx: "2" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 20h8M12 16v4" })
] });
function ThemeSwitch({ value, onChange, compact = false, className }) {
  const options = [["light", "Light", sun], ["dark", "Dark", moon], ["system", "System", auto]].map(([key, label, icon]) => ({ value: key, label: compact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-sr", children: label }) : label, icon }));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, { label: "Appearance", className: cx("ck-theme", className), value, onChange, options });
}
function Checkbox({ checked = false, indeterminate = false, onChange, label, hint, disabled, className, id, ...props }) {
  const ref = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: cx("ck-check", disabled && "is-disabled", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ref, id, type: "checkbox", checked, disabled, onChange: (event) => onChange == null ? void 0 : onChange(event.target.checked, event), ...props }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-check__box", "aria-hidden": "true" }),
    (label || hint) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ck-check__text", children: [
      label,
      hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: hint })
    ] })
  ] });
}
function Switch({ checked = false, onChange, label, disabled, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: cx("ck-switch", disabled && "is-disabled", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "checkbox", role: "switch", checked, "aria-checked": checked, disabled, onChange: (event) => onChange == null ? void 0 : onChange(event.target.checked, event), ...props }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-switch__track", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}) }),
    label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-switch__label", children: label })
  ] });
}
function RadioGroup({ name, value, onChange, options, label, variant = "list", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "radiogroup", "aria-label": label, className: cx("ck-radios", `ck-radios--${variant}`, className), children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: cx("ck-radio", option.value === value && "is-checked", option.disabled && "is-disabled"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "radio", name, value: option.value, checked: option.value === value, disabled: option.disabled, onChange: () => onChange == null ? void 0 : onChange(option.value) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-radio__dot", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ck-radio__text", children: [
      option.label,
      option.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: option.hint })
    ] })
  ] }, option.value)) });
}
function Chip({ selected = false, onClick, icon, count, children, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", "aria-pressed": selected, onClick, className: cx("ck-chip", className), ...props, children: [
    icon,
    children,
    count != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-chip__count", children: count })
  ] });
}
function Menu({ trigger, items, label = "More actions", align = "end", className }) {
  const [open, setOpen] = (0, import_react.useState)(false);
  const root = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: root, className: cx("ck-menu", className), children: [
    import_react.default.cloneElement(trigger, { "aria-haspopup": "menu", "aria-expanded": open, onClick: () => setOpen(!open) }),
    open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "menu", "aria-label": label, className: cx("ck-menu__list", `ck-menu__list--${align}`), children: items.map((item, index) => item === "divider" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "ck-menu__divider" }, index) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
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
function Tooltip({ label, children, side = "top" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx("ck-tooltip", `ck-tooltip--${side}`), "data-tip": label, children });
}
var dialogCount = 0;
function Dialog({ open, title, description, onClose, footer, children, tone, size = "sm", closeLabel = "Close" }) {
  const ref = (0, import_react.useRef)(null);
  const [id] = (0, import_react.useState)(() => `ck-dialog-${++dialogCount}`);
  (0, import_react.useEffect)(() => {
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
  return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck ck-dialog-root", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-dialog__backdrop", onClick: onClose }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { ref, role: tone === "danger" ? "alertdialog" : "dialog", "aria-modal": "true", "aria-labelledby": `${id}-title`, "aria-describedby": description ? `${id}-desc` : void 0, className: cx("ck-dialog", `ck-dialog--${size}`), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "ck-dialog__head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: `${id}-title`, children: title }),
          description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { id: `${id}-desc`, className: "ck-dialog__desc", children: description })
        ] }),
        size !== "sm" && onClose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-dialog__close", "aria-label": closeLabel, onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 6l12 12M18 6 6 18" }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-dialog__body", children }),
      footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "ck-dialog__footer", children: footer })
    ] })
  ] }), document.body);
}
var searchIcon = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "11", cy: "11", r: "6.5" }),
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m16 16 4.5 4.5" })
] });
var comboCount = 0;
function SearchField({ value, onChange, onSelect, suggestions, placeholder = "Search", label = "Search", className, renderSuggestion, ...props }) {
  const [open, setOpen] = (0, import_react.useState)(false);
  const [active, setActive] = (0, import_react.useState)(-1);
  const [id] = (0, import_react.useState)(() => `ck-search-${++comboCount}`);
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-search", className), children: [
    searchIcon,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
    value && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-search__clear", "aria-label": "Clear search", onMouseDown: (event) => event.preventDefault(), onClick: () => onChange(""), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 8l8 8M16 8l-8 8" }) }) }),
    showList && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { id: `${id}-list`, role: "listbox", className: "ck-search__list", children: list.map((item, index) => {
      var _a, _b;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
var pad2 = (n) => String(n).padStart(2, "0");
var toISODate = (date) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
var fromISODate = (value) => {
  const [y, m, d] = String(value || "").split("-").map(Number);
  return y && m && d ? new Date(y, m - 1, d) : null;
};
var WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
function Calendar({ value, onChange, min, max, marks = {}, label = "Calendar", locale, rangeStart, rangeEnd }) {
  const selected = fromISODate(value);
  const [view, setView] = (0, import_react.useState)(() => {
    const base = selected || /* @__PURE__ */ new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const [focus, setFocus] = (0, import_react.useState)(() => value || toISODate(/* @__PURE__ */ new Date()));
  const gridRef = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-calendar", role: "group", "aria-label": label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-calendar__head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-calendar__nav", "aria-label": "Previous month", onClick: () => shift(-1), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m15 6-6 6 6 6" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { "aria-live": "polite", children: view.toLocaleDateString(locale, { month: "long", year: "numeric" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-calendar__nav", "aria-label": "Next month", onClick: () => shift(1), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m9 6 6 6-6 6" }) }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: gridRef, className: "ck-calendar__grid", role: "grid", children: [
      WEEKDAYS.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-calendar__dow", "aria-hidden": "true", children: day }, day)),
      cells.map((date, index) => {
        if (!date) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}, `blank-${index}`);
        const iso = toISODate(date);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref, className: cx("ck-datepicker", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "ck-input ck-datepicker__button", "aria-haspopup": "dialog", "aria-expanded": open, "aria-label": `${label}: ${date ? date.toLocaleDateString(locale) : "not set"}`, onClick: () => setOpen((value2) => !value2), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3.5", y: "5", width: "17", height: "15", rx: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.5 10h17M8 3v4M16 3v4" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: date ? "" : "ck-datepicker__placeholder", children: date ? date.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" }) : placeholder })
    ] }),
    clearable && value && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-search__clear", "aria-label": `Clear ${label}`, onClick: () => onChange == null ? void 0 : onChange(""), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 8l8 8M16 8l-8 8" }) }) }),
    open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-datepicker__pop", role: "dialog", "aria-label": label, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { value, min, max, locale, label, onChange: (iso) => {
      onChange == null ? void 0 : onChange(iso);
      setOpen(false);
    } }) })
  ] });
}
function DateTimePicker({ value, onChange, min, max, label = "Date and time", locale, className, defaultTime = "23:59", required }) {
  const [date = "", time = ""] = String(value || "").split("T");
  const set = (nextDate, nextTime) => onChange == null ? void 0 : onChange(nextDate ? `${nextDate}T${nextTime || defaultTime}` : "");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-datetime", className), role: "group", "aria-label": label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatePicker, { value: date, min: min == null ? void 0 : min.slice(0, 10), max: max == null ? void 0 : max.slice(0, 10), locale, label: `${label} date`, onChange: (next) => set(next, time) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "time", className: "ck-input ck-datetime__time", "aria-label": `${label} time`, value: time.slice(0, 5), required, disabled: !date, onChange: (event) => set(date, event.target.value) })
  ] });
}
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
function DateRangePicker({ value = {}, onChange, min, max, label = "Dates", placeholder = "Any date", locale, className }) {
  const [open, setOpen, ref] = usePopover();
  const [picking, setPicking] = (0, import_react.useState)(null);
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref, className: cx("ck-datepicker ck-daterange", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "ck-input ck-datepicker__button", "aria-haspopup": "dialog", "aria-expanded": open, "aria-label": `${label}: ${from || to ? text : "any"}`, onClick: () => {
      setPicking(null);
      setOpen((current) => !current);
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3.5", y: "5", width: "17", height: "15", rx: "3" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.5 10h17M8 3v4M16 3v4" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: from || to ? "" : "ck-datepicker__placeholder", children: text })
    ] }),
    (from || to) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-search__clear", "aria-label": `Clear ${label}`, onClick: () => {
      setPicking(null);
      onChange == null ? void 0 : onChange({ from: "", to: "" });
    }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 8l8 8M16 8l-8 8" }) }) }),
    open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-datepicker__pop", role: "dialog", "aria-label": label, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "ck-daterange__hint", "aria-live": "polite", children: picking ? "Now pick the end date" : "Pick the start date" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { rangeStart: from, rangeEnd: to, min, max, locale, label, onChange: pick })
    ] })
  ] });
}
var FilterSelect = (0, import_react.forwardRef)(function FilterSelect2({ label, icon, className, children, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: cx("ck-filter", className), children: [
    icon,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-filter__label", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", { ref, "aria-label": label, ...props, children })
  ] });
});
function SelectionBar({ count = 0, noun = "selected", onClear, children, className }) {
  if (!count) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-selbar", className), role: "region", "aria-label": "Selection actions", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { className: "ck-selbar__count", "aria-live": "polite", children: [
      count,
      " ",
      noun
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-selbar__actions", children }),
    onClear && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-btn ck-btn--ghost ck-btn--sm", onClick: onClear, children: "Clear" })
  ] });
}
function PlanCard({ name, price, period, description, features = [], action, featured = false, badge, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: cx("ck-plan", featured && "is-featured", className), "aria-label": name, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-plan__head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: name }),
      badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-badge ck-badge--blue", children: badge })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "ck-plan__price", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: price }),
      period && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: period })
    ] }),
    description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "ck-plan__desc", children: description }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "ck-plan__features", children: features.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m5 12.5 4.5 4.5L19 7.5" }) }),
      feature
    ] }, String(feature))) }),
    action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-plan__action", children: action })
  ] });
}
function FileDrop({ accept, onFile, preview, onClear, label = "Drop a file here or browse", hint, disabled, className }) {
  const [over, setOver] = (0, import_react.useState)(false);
  const input = (0, import_react.useRef)(null);
  const take = (files) => {
    const file = files == null ? void 0 : files[0];
    if (file && !disabled) onFile == null ? void 0 : onFile(file);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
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
        preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: preview, alt: "", className: "ck-filedrop__preview" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", className: "ck-filedrop__icon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-filedrop__text", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-filedrop__browse", disabled, onClick: () => {
            var _a;
            return (_a = input.current) == null ? void 0 : _a.click();
          }, children: label }),
          hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hint })
        ] }),
        preview && onClear && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "ck-btn ck-btn--secondary ck-btn--sm", onClick: onClear, children: "Remove" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ref: input, type: "file", accept, hidden: true, onChange: (event) => {
          take(event.target.files);
          event.target.value = "";
        } })
      ]
    }
  );
}
function CopyBlock({ text, label = "Copy", copiedLabel = "Copied", maxHeight = 220, className }) {
  const [copied, setCopied] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-copyblock", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { style: { maxHeight }, tabIndex: 0, children: text }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: cx("ck-btn ck-btn--sm", copied ? "ck-btn--secondary" : "ck-btn--primary", "ck-copyblock__button"), onClick: copy, "aria-live": "polite", children: copied ? copiedLabel : label })
  ] });
}
function Alert({ tone = "info", title, icon, children, action, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: tone === "danger" ? "alert" : "status", className: cx("ck-alert", `ck-alert--${tone}`, className), children: [
    icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-alert__icon", "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-alert__text", children: [
      title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: title }),
      children
    ] }),
    action
  ] });
}
function Spinner({ size = 18, label = "Loading" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-spinner ck-spinner--standalone", style: { width: size, height: size }, role: "status", "aria-label": label });
}
function BackLink({ as: Tag = "a", children = "Back", icon, className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag, { className: cx("ck-back", className), ...props, children: [
    icon || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m15 18-6-6 6-6" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children })
  ] });
}
function Breadcrumbs({ items, label = "Breadcrumb" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { "aria-label": label, className: "ck-crumbs", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: items.map((item, index) => {
    const last = index === items.length - 1;
    const { label: text, as: Tag = "a", ...props } = item;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: last ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-current": "page", children: text }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { ...props, children: text }) }, index);
  }) }) });
}
function Pagination({ page, pages, onChange, label = "Pages" }) {
  if (pages <= 1) return null;
  const list = [...new Set([1, page - 1, page, page + 1, pages].filter((n) => n >= 1 && n <= pages))].sort((a, b) => a - b);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { "aria-label": label, className: "ck-pages", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", disabled: page <= 1, onClick: () => onChange(page - 1), "aria-label": "Previous page", children: "\u2039" }),
    list.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.default.Fragment, { children: [
      i > 0 && n - list[i - 1] > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": "true", children: "\u2026" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-current": n === page ? "page" : void 0, onClick: () => onChange(n), children: n })
    ] }, n)),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", disabled: page >= pages, onClick: () => onChange(page + 1), "aria-label": "Next page", children: "\u203A" })
  ] });
}
function Avatar({ name = "", src, size = 32, className }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join("");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx("ck-avatar", className), style: { width: size, height: size, fontSize: size * 0.4 }, "aria-label": name || void 0, role: name ? "img" : void 0, children: src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src, alt: "" }) : initials });
}
function Kbd({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", { className: "ck-kbd", children });
}
function Divider({ label }) {
  return label ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-divider ck-divider--label", role: "separator", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "ck-divider" });
}
function Table({ columns, rows, rowKey = (row) => row.id, empty = "Nothing here yet.", caption }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-table-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "ck-table", children: [
    caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", { children: caption }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "col", style: { textAlign: column.align }, children: column.label }, column.key)) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.length ? rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { style: { textAlign: column.align }, children: column.render ? column.render(row, index) : row[column.key] }, column.key)) }, rowKey(row, index))) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { colSpan: columns.length, className: "ck-table__empty", children: empty }) }) })
  ] }) });
}
function PageLoader({ src, label = "Loading", size = 154, fullScreen = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-page-loader", fullScreen && "ck-page-loader--full"), role: "status", children: [
    src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src, width: size, height: Math.round(size * 1.11), alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-spinner ck-spinner--standalone", style: { width: 40, height: 40 } }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-sr", children: label })
  ] });
}
function LoadingDots({ label = "Loading" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ck-dots", role: "status", "aria-label": label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
  ] });
}
function IndeterminateBar({ label = "Loading" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-indeterminate", role: "progressbar", "aria-label": label, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}) });
}
function SkeletonText({ lines = 3 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-skeleton-text", "aria-hidden": "true", children: Array.from({ length: lines }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-skeleton", style: { height: 12, width: i === lines - 1 ? "62%" : "100%" } }, i)) });
}
function SkeletonCard() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ck-card ck-card--pad ck-skeleton-card", "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-skeleton", style: { width: 36, height: 36, borderRadius: 10 } }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { flex: 1, display: "grid", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-skeleton", style: { height: 14, width: "55%" } }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-skeleton", style: { height: 12, width: "85%" } })
    ] })
  ] });
}
var reduced = () => {
  var _a;
  return typeof window !== "undefined" && ((_a = window.matchMedia) == null ? void 0 : _a.call(window, "(prefers-reduced-motion: reduce)").matches);
};
function AnimatedNumber({ value = 0, duration = 700, format = (n) => Math.round(n).toLocaleString() }) {
  const [shown, setShown] = (0, import_react.useState)(reduced() ? value : 0);
  const from = (0, import_react.useRef)(0);
  (0, import_react.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-number", children: format(shown) });
}
function Reveal({ as: Tag = "div", delay = 0, className, children, ...props }) {
  const ref = (0, import_react.useRef)(null);
  const [seen, setSeen] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { ref, className: cx("ck-reveal", seen && "is-in", className), style: { transitionDelay: `${delay}ms` }, ...props, children });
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
  const [items, setItems] = (0, import_react.useState)([]);
  (0, import_react.useEffect)(() => {
    const add = (item) => {
      setItems((list) => [...list.slice(-2), item]);
      setTimeout(() => setItems((list) => list.filter((other) => other.id !== item.id)), item.duration);
    };
    toastListeners.add(add);
    return () => toastListeners.delete(add);
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck ck-toaster", "aria-live": "polite", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("ck-toast", `ck-toast--${item.tone}`), role: "status", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-toast__dot", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-toast__text", children: item.title }),
    item.action
  ] }, item.id)) });
}
function Accordion({ items, defaultOpen }) {
  const [open, setOpen] = (0, import_react.useState)(defaultOpen != null ? defaultOpen : null);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-accordion", children: items.map((item) => {
    const isOpen = open === item.id;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: cx("ck-accordion__item", isOpen && "is-open"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", "aria-expanded": isOpen, "aria-controls": `ck-acc-${item.id}`, onClick: () => setOpen(isOpen ? null : item.id), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6 9 6 6 6-6" }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: `ck-acc-${item.id}`, className: "ck-accordion__panel", hidden: !isOpen, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: item.content }) })
    ] }, item.id);
  }) });
}
function Steps({ steps, current = 0, label = "Progress" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { className: "ck-steps", "aria-label": label, children: steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: cx(index < current && "is-done", index === current && "is-current"), "aria-current": index === current ? "step" : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-steps__dot", children: index < current ? "\u2713" : index + 1 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ck-steps__label", children: step })
  ] }, step)) });
}
function Rating({ value = 0, onChange, label = "Rating", max = 5 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ck-rating", role: onChange ? "radiogroup" : "img", "aria-label": onChange ? label : `${label}: ${value} of ${max}`, children: Array.from({ length: max }, (_, i) => {
    const n = i + 1;
    const star = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", width: "20", height: "20", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m12 2.8 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L3 9.4l6.2-.9z" }) });
    return onChange ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", role: "radio", "aria-checked": value === n, "aria-label": `${n} of ${max}`, className: cx(n <= value && "is-on"), onClick: () => onChange(n), children: star }, n) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx(n <= value && "is-on"), children: star }, n);
  }) });
}
