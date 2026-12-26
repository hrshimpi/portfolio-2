"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {} // storage can be blocked; the theme still switches
  };

  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark theme" className="min-h-11 rounded-full border border-line px-4 font-mono text-xs text-muted hover:text-heading">
      <span className="theme-to-light">☀︎ Light</span>
      <span className="theme-to-dark">☾︎ Dark</span>
    </button>
  );
}
