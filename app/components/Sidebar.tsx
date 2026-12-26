"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { email, github, linkedin, navLinks } from "@/lib/content";

export default function Sidebar() {
  const [active, setActive] = useState<string>(navLinks[0][0]);

  useEffect(() => {
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      let current: string = navLinks[0][0];
      for (const [id] of navLinks) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= window.innerHeight * 0.4) current = id;
      }
      setActive(atEnd ? navLinks[navLinks.length - 1][0] : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="top" className="flex flex-col justify-between gap-8 pb-10 pt-24 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:py-10">
      <div>
        <div className="flex items-start justify-between gap-4">
          <Image src="/images/headshot.jpg" alt="Himanshu Shimpi" width={800} height={1000} priority sizes="120px" className="rise h-[120px] w-24 rounded-xl object-cover" />
          <div className="hidden lg:block"><ThemeToggle /></div>
        </div>
        <h1 className="rise mt-5 text-4xl font-semibold leading-[1.05] tracking-tight">Himanshu Shimpi</h1>
        <p className="eyebrow rise mt-3">Platform / Cloud Engineer — AI Infrastructure</p>
        <p className="rise mt-4 max-w-sm text-lg text-heading">I build cloud platforms and AI systems that teams can ship on with confidence.</p>
        <p className="rise mt-3 flex flex-wrap items-center gap-x-3 text-sm text-muted">
          <span className="inline-flex items-center gap-2 text-body">
            <span aria-hidden className="pulse-dot h-2 w-2 rounded-full bg-ok" />Open to full-time roles
          </span>
          <span>Dallas–Fort Worth, TX · relocation &amp; remote</span>
        </p>
        <div className="rise mt-5 flex flex-wrap gap-3">
          <Link href="/resume" className="btn btn-primary">View Resume <span aria-hidden>→</span></Link>
          <a href="#contact" className="btn btn-outline">Contact me</a>
        </div>
      </div>
      <nav aria-label="Sections" className="hidden lg:block [@media(max-height:760px)]:hidden">
        {navLinks.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className="group flex w-max items-center gap-3 py-1.5">
            <span className={`h-px transition-all ${active === id ? "w-12 bg-heading" : "w-6 bg-line group-hover:w-12"}`} />
            <span className={`font-mono text-xs uppercase tracking-widest ${active === id ? "text-heading" : "text-muted group-hover:text-heading"}`}>{label}</span>
          </a>
        ))}
      </nav>
      <p className="flex gap-6 text-sm">
        <a className="link" href={github} target="_blank" rel="noreferrer">GitHub ↗︎</a>
        <a className="link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗︎</a>
        <a className="link" href={`mailto:${email}`}>Email ↗︎</a>
      </p>
    </header>
  );
}
