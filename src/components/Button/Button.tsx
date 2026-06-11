import React from "react";
import { ButtonProps } from "./Button.types";

const CSS = `
.fgm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: 8px;
  font-family: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.15s, transform 0.1s;
  text-decoration: none;
  white-space: nowrap;
}
.fgm-primary   { background: #2563eb; color: #fff; }
.fgm-secondary { background: #f1f5f9; color: #1e293b; }
.fgm-danger    { background: #dc2626; color: #fff; }
.fgm-ghost     { background: transparent; color: #2563eb; }
.fgm-outline   { background: transparent; color: #2563eb; border: 1.5px solid #2563eb; }
.fgm-sm { padding: 6px 12px; font-size: 13px; min-height: 32px; }
.fgm-md { padding: 9px 18px; font-size: 14px; min-height: 40px; }
.fgm-lg { padding: 12px 24px; font-size: 16px; min-height: 48px; }
.fgm-full  { width: 100%; }
.fgm-disabled { opacity: 0.55; cursor: not-allowed; }
@media (max-width: 640px) {
  .fgm-btn { border-radius: 6px; }
  .fgm-sm { padding: 5px 10px; font-size: 12px; min-height: 28px; }
  .fgm-md { padding: 8px 14px; font-size: 13px; min-height: 36px; }
  .fgm-lg { padding: 10px 18px; font-size: 14px; min-height: 42px; }
}
`;

let injected = false;
function injectStyles() {
  if (injected || typeof document === "undefined") return;
  const el = document.createElement("style");
  el.setAttribute("data-fgm-buttonui", "");
  el.textContent = CSS;
  document.head.appendChild(el);
  injected = true;
}

const Spinner = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    style={{ animation: "fgm-spin 0.7s linear infinite" }}
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3" />
    <path d="M8 2a6 6 0 0 1 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <style>{`@keyframes fgm-spin { to { transform: rotate(360deg); } }`}</style>
  </svg>
);

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      disabled,
      className,
      children,
      ...rest
    },
    ref
  ) => {
    injectStyles();

    const isDisabled = disabled || loading;

    const classes = [
      "fgm-btn",
      `fgm-${variant}`,
      `fgm-${size}`,
      fullWidth ? "fgm-full" : "",
      isDisabled ? "fgm-disabled" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button ref={ref} disabled={isDisabled} className={classes} {...rest}>
        {loading ? <Spinner /> : leftIcon}
        {children}
        {!loading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
