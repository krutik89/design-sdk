import { useEffect as i, useState as f } from "react";
import { jsxs as c, jsx as a } from "react/jsx-runtime";
function u(...t) {
  return t.filter(Boolean).join(" ");
}
const b = {
  xsmall: "BodyXSmallSemibold",
  small: "BodyXSmallSemibold",
  medium: "BodyMediumSemibold",
  large: "BodyLargeSemibold"
};
function L({
  className: t,
  variant: o = "primary",
  tone: n = "primary",
  size: e = "large",
  leadingIcon: s,
  trailingIcon: d,
  children: r,
  type: l = "button",
  ...m
}) {
  return /* @__PURE__ */ c(
    "button",
    {
      className: u(
        "fds-button",
        `fds-button--${o}`,
        `fds-button--${n}`,
        `fds-button--${e}`,
        t
      ),
      type: l,
      ...m,
      children: [
        s ? /* @__PURE__ */ a("span", { "aria-hidden": "true", className: "fds-button__icon", children: s }) : null,
        /* @__PURE__ */ a("span", { className: u("fds-button__label", b[e]), children: r }),
        d ? /* @__PURE__ */ a("span", { "aria-hidden": "true", className: "fds-button__icon", children: d }) : null
      ]
    }
  );
}
const h = {
  xsmall: "BodyXSmallSemibold",
  small: "BodyXSmallSemibold",
  medium: "BodyMediumSemibold",
  large: "BodyLargeSemibold"
};
function y({
  className: t,
  tone: o = "primary",
  size: n = "large",
  leadingIcon: e,
  trailingIcon: s,
  children: d,
  ...r
}) {
  return /* @__PURE__ */ c(
    "a",
    {
      className: u(
        "fds-button",
        "fds-button--tertiary",
        "fds-link-button",
        `fds-button--${o}`,
        `fds-button--${n}`,
        t
      ),
      ...r,
      children: [
        e ? /* @__PURE__ */ a("span", { "aria-hidden": "true", className: "fds-button__icon", children: e }) : null,
        /* @__PURE__ */ a("span", { className: u("fds-button__label", h[n]), children: d }),
        s ? /* @__PURE__ */ a("span", { "aria-hidden": "true", className: "fds-button__icon", children: s }) : null
      ]
    }
  );
}
function B({
  className: t,
  tone: o = "primary",
  size: n = "large",
  emphasis: e = "intense",
  icon: s,
  type: d = "button",
  ...r
}) {
  return /* @__PURE__ */ a(
    "button",
    {
      className: u(
        "fds-button",
        "fds-icon-button",
        `fds-icon-button--${e}`,
        `fds-icon-button--${n}`,
        `fds-button--${o}`,
        t
      ),
      type: d,
      ...r,
      children: /* @__PURE__ */ a("span", { "aria-hidden": "true", className: "fds-button__icon", children: s })
    }
  );
}
function p(t, o) {
  i(() => {
    const n = (e) => {
      !t.current || t.current.contains(e.target) || o(e);
    };
    return document.addEventListener("mousedown", n), document.addEventListener("touchstart", n), () => {
      document.removeEventListener("mousedown", n), document.removeEventListener("touchstart", n);
    };
  }, [t, o]);
}
function E(t) {
  const [o, n] = f(
    () => typeof window < "u" ? window.matchMedia(t).matches : !1
  );
  return i(() => {
    const e = window.matchMedia(t), s = (d) => n(d.matches);
    return e.addEventListener("change", s), n(e.matches), () => e.removeEventListener("change", s);
  }, [t]), o;
}
function v(t, o, n = !0) {
  i(() => {
    if (!n) return;
    const e = (s) => {
      s.key === t && o(s);
    };
    return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
  }, [t, o, n]);
}
export {
  L as Button,
  B as IconButton,
  y as LinkButton,
  u as cn,
  p as useClickOutside,
  v as useKeyboard,
  E as useMediaQuery
};
//# sourceMappingURL=index.js.map
