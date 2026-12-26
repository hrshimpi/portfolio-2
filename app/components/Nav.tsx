"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "@/lib/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      let current = "";
      for (const [id] of navLinks) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= 140) current = id;
      }
      setActive(atEnd ? navLinks[navLinks.length - 1][0] : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${scrolled || open ? "border-line bg-page/90 backdrop-blur" : "border-transparent"}`}>
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <a href="#top" className="font-semibold text-heading" onClick={() => setOpen(false)}>Himanshu Shimpi</a>
          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {navLinks.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={`relative py-1 text-sm hover:text-heading ${active === id ? "text-heading" : "text-muted"}`} aria-current={active === id ? "location" : undefined}>
                {label}
                {active === id && <span className="bg-cyan absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full" />}
              </a>
            ))}
            <Link href="/resume" className="btn btn-outline">View Resume</Link>
            <ThemeToggle />
          </nav>
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button type="button" className="min-h-11 px-2 text-sm font-semibold text-heading" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="fixed inset-0 z-40 flex flex-col gap-2 bg-page px-6 pt-24 md:hidden">
          {navLinks.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="border-b border-line py-4 text-2xl text-heading" onClick={() => setOpen(false)}>{label}</a>
          ))}
          <Link href="/resume" className="btn btn-primary mt-6">View Resume</Link>
        </nav>
      )}
    </>
  );
}
