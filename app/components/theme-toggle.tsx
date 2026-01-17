"use client";

import * as React from "react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="h-10 w-10 rounded-full border border-[color:var(--border)]" />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--foreground)] transition hover:border-[color:var(--muted-strong)] hover:bg-[color:var(--surface-strong)]"
    >
      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400/30 via-transparent to-purple-500/30 opacity-0 transition group-hover:opacity-100" />
      <span className="relative text-sm font-semibold">
        {isDark ? "D" : "L"}
      </span>
    </button>
  );
}
