// src/index.js
import React, { forwardRef, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var cx = (...parts) => parts.filter(Boolean).join(" ");
var Button = forwardRef(function Button2({ as: Tag = "button", variant = "primary", size, icon, count, loading = false, className, children, type, disabled, ...props }, ref) {
  const iconOnly = !children && icon;
  return /* @__PURE__ */ jsxs(
    Tag,
    {
      ref,
      type: Tag === "button" ? type || "button" : void 0,
      disabled: Tag === "button" ? disabled || loading : void 0,
      "aria-busy": loading || void 0,
      className: cx("ck-btn", `ck-btn--${variant}`, size && `ck-btn--${size}`, iconOnly && "ck-btn--icon", className),
      ...props,
      children: [
        loading ? /* @__PURE__ */ jsx("span", { className: "ck-spinner", "aria-hidden": "true" }) : icon,
        children,
        count != null && count !== 0 && /* @__PURE__ */ jsx("span", { className: "ck-btn__count", children: count })
      ]
    }
  );
});
function IconButton({ label, icon, variant = "ghost", size = "sm", ...props }) {
  return /* @__PURE__ */ jsx(Button, { variant, size, icon, "aria-label": label, title: label, ...props });
}
function Card({ as: Tag = "div", interactive = false, pad = true, spine, className, style, children, ...props }) {
  return /* @__PURE__ */ jsx(Tag, { className: cx("ck-card", pad && "ck-card--pad", interactive && "ck-card--interactive", spine && "ck-card--spine", className), style: spine ? { "--ck-spine": spine, ...style } : style, ...props, children });
}
function IconTile({ icon, tone = "neutral", size = "md", className }) {
  return /* @__PURE__ */ jsx("span", { className: cx("ck-icon-tile", `ck-icon-tile--${tone}`, size !== "md" && `ck-icon-tile--${size}`, className), "aria-hidden": "true", children: icon });
}
function Segmented({ options, value, onChange, label, className, renderLink }) {
  const ref = useRef(null);
  const [thumb, setThumb] = useState(null);
  useLayoutEffect(() => {
    var _a;
    const active = (_a = ref.current) == null ? void 0 : _a.querySelector('[data-active="true"]');
    if (active) setThumb({ left: active.offsetLeft, width: active.offsetWidth });
  }, [value, options]);
  useEffect(() => {
    const onResize = () => {
      var _a;
      const active = (_a = ref.current) == null ? void 0 : _a.querySelector('[data-active="true"]');
      if (active) setThumb({ left: active.offsetLeft, width: active.offsetWidth });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return /* @__PURE__ */ jsxs("div", { ref, role: renderLink ? "navigation" : "radiogroup", "aria-label": label, className: cx("ck-seg", className), children: [
    thumb && /* @__PURE__ */ jsx("span", { className: "ck-seg__thumb", style: { left: thumb.left, width: thumb.width }, "aria-hidden": "true" }),
    options.map((option) => {
      const active = option.value === value;
      const content = /* @__PURE__ */ jsxs(Fragment, { children: [
        option.icon,
        option.label
      ] });
      if (renderLink) return React.cloneElement(renderLink(option, content), { key: option.value, "data-active": active, "aria-current": active ? "page" : void 0 });
      return /* @__PURE__ */ jsx("button", { type: "button", role: "radio", "aria-checked": active, "data-active": active, onClick: () => onChange == null ? void 0 : onChange(option.value), children: content }, option.value);
    })
  ] });
}
function Field({ label, htmlFor, hint, children }) {
  return /* @__PURE__ */ jsxs("div", { className: "ck-field", children: [
    label && /* @__PURE__ */ jsx("label", { className: "ck-label", htmlFor, children: label }),
    children,
    hint && /* @__PURE__ */ jsx("span", { className: "ck-card__sub", children: hint })
  ] });
}
var Input = forwardRef(function Input2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx("input", { ref, className: cx("ck-input", className), ...props });
});
var Textarea = forwardRef(function Textarea2({ className, ...props }, ref) {
  return /* @__PURE__ */ jsx("textarea", { ref, className: cx("ck-input", className), ...props });
});
var Select = forwardRef(function Select2({ className, children, ...props }, ref) {
  return /* @__PURE__ */ jsx("select", { ref, className: cx("ck-input", className), ...props, children });
});
function Badge({ tone, className, children, ...props }) {
  return /* @__PURE__ */ jsx("span", { className: cx("ck-badge", tone && `ck-badge--${tone}`, className), ...props, children });
}
function Stat({ label, value, hint, icon, accent = false, className }) {
  return /* @__PURE__ */ jsxs("div", { className: cx("ck-stat", accent && "ck-stat--accent", className), children: [
    /* @__PURE__ */ jsxs("span", { className: "ck-stat__label", children: [
      icon,
      label
    ] }),
    /* @__PURE__ */ jsx("strong", { className: "ck-stat__value", children: value }),
    hint && /* @__PURE__ */ jsx("span", { className: "ck-stat__hint", children: hint })
  ] });
}
function Progress({ value = 0, max = 100, label }) {
  const percent = max ? Math.max(0, Math.min(100, value / max * 100)) : 0;
  return /* @__PURE__ */ jsx("div", { className: "ck-progress", role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value, children: /* @__PURE__ */ jsx("i", { style: { width: `${percent}%` } }) });
}
function Ring({ value = 0, size = 56, children, label }) {
  return /* @__PURE__ */ jsx("div", { className: "ck-ring", role: "img", "aria-label": label || `${Math.round(value)}%`, style: { "--value": Math.max(0, Math.min(100, value)), "--size": `${size}px` }, children: /* @__PURE__ */ jsx("span", { children: children != null ? children : `${Math.round(value)}%` }) });
}
function EmptyState({ icon, title, children, action }) {
  return /* @__PURE__ */ jsxs("div", { className: "ck-empty", children: [
    icon && /* @__PURE__ */ jsx("span", { className: "ck-empty__icon", "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ jsx("h3", { children: title }),
    children && /* @__PURE__ */ jsx("p", { children }),
    action
  ] });
}
function Skeleton({ height = 16, width = "100%", className }) {
  return /* @__PURE__ */ jsx("div", { className: cx("ck-skeleton", className), style: { height, width }, "aria-hidden": "true" });
}
function PageHeader({ title, subtitle, back, actions, children }) {
  return /* @__PURE__ */ jsxs("header", { className: "ck-header", children: [
    back,
    /* @__PURE__ */ jsxs("div", { className: "ck-header__titles", children: [
      /* @__PURE__ */ jsx("h1", { children: title }),
      subtitle && /* @__PURE__ */ jsx("p", { className: "ck-header__sub", children: subtitle })
    ] }),
    actions && /* @__PURE__ */ jsx("div", { className: "ck-header__actions", children: actions }),
    children
  ] });
}
function SlideOver({ open, title, onClose, footer, children, label }) {
  const ref = useRef(null);
  useEffect(() => {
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
  return createPortal(/* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "ck-panel-backdrop", onClick: onClose, "aria-hidden": "true" }),
    /* @__PURE__ */ jsxs("aside", { ref, tabIndex: -1, role: "dialog", "aria-modal": "true", "aria-label": label || (typeof title === "string" ? title : void 0), className: "ck ck-panel", children: [
      /* @__PURE__ */ jsxs("div", { className: "ck-panel__head", children: [
        /* @__PURE__ */ jsx("h2", { children: title }),
        /* @__PURE__ */ jsx(IconButton, { label: "Close", onClick: onClose, icon: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: /* @__PURE__ */ jsx("path", { d: "M18 6 6 18M6 6l12 12" }) }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "ck-panel__body", children }),
      footer && /* @__PURE__ */ jsx("div", { className: "ck-panel__foot", children: footer })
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
  const [preference, setPreference] = useState(getThemePreference);
  const [resolved, setResolved] = useState(() => resolveTheme(preference));
  useEffect(() => {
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
var sun = /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: [
  /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "4" }),
  /* @__PURE__ */ jsx("path", { d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" })
] });
var moon = /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsx("path", { d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" }) });
var auto = /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
  /* @__PURE__ */ jsx("rect", { x: "3", y: "4", width: "18", height: "12", rx: "2" }),
  /* @__PURE__ */ jsx("path", { d: "M8 20h8M12 16v4" })
] });
function ThemeSwitch({ value, onChange, compact = false, className }) {
  const options = [["light", "Light", sun], ["dark", "Dark", moon], ["system", "System", auto]].map(([key, label, icon]) => ({ value: key, label: compact ? /* @__PURE__ */ jsx("span", { className: "ck-sr", children: label }) : label, icon }));
  return /* @__PURE__ */ jsx(Segmented, { label: "Appearance", className: cx("ck-theme", className), value, onChange, options });
}
export {
  Badge,
  Button,
  Card,
  EmptyState,
  Field,
  IconButton,
  IconTile,
  Input,
  PageHeader,
  Progress,
  Ring,
  Segmented,
  Select,
  Skeleton,
  SlideOver,
  Stat,
  Textarea,
  ThemeSwitch,
  applyTheme,
  burst,
  getThemePreference,
  resolveTheme,
  useTheme
};
