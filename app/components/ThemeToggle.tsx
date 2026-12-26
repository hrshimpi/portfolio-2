"use client";

export default function ThemeToggle({ className, showLabel = false }: { className: string; showLabel?: boolean }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {} // storage can be blocked; the theme still switches
  };

  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark mode" title="Light or dark mode" className={className}>
      <span className="theme-to-dark">☾︎{showLabel && " Dark mode"}</span>
      <span className="theme-to-light">☀︎{showLabel && " Light mode"}</span>
    </button>
  );
}
