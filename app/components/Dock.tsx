"use client";

import Link from "next/link";
import { email, github, linkedin } from "@/lib/content";

const path = {
  home: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z",
  work: "M4 8h16v12H4zM9 8V5h6v3",
  projects: "m8 8-4 4 4 4m8-8 4 4-4 4",
  github: "M9 19c-4 1.3-4-2-6-2.500m12 5.500v-3.500c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.600 1.300a12.300 12.300 0 0 0-6.400 0C6.100 3.800 5 4.100 5 4.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 3.600 10.500c0 4.600 2.700 5.700 5.500 6-.6.6-.6 1.200-.5 2V22",
  linkedin: "M5 9v11M5 4.500v.5M10 20V9m0 4.500c0-6 9-6 9 0V20",
  mail: "M3 6h18v12H3zm0 0 9 7 9-7",
  resume: "M6 3h8l4 4v14H6zm8 0v4h4M9 12h6M9 16h6",
};

const Icon = ({ d }: { d: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const item = "dock-item grid h-9 w-9 place-items-center rounded-full text-body hover:bg-alt hover:text-heading min-[420px]:h-10 min-[420px]:w-10";

export default function Dock() {
  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {} // storage can be blocked; the theme still switches
  };

  const inPage = [["#top", "Home", path.home], ["#experience", "Experience", path.work], ["#work", "Projects", path.projects]];
  const external = [[github, "GitHub", path.github], [linkedin, "LinkedIn", path.linkedin], [`mailto:${email}`, "Email", path.mail]];

  return (
    <nav aria-label="Main" className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-line bg-card/90 p-1.5 shadow-lg backdrop-blur">
      {inPage.map(([href, label, d]) => (
        <a key={label} href={href} aria-label={label} title={label} className={item}><Icon d={d} /></a>
      ))}
      <span aria-hidden className="mx-1 h-6 w-px bg-line" />
      {external.map(([href, label, d]) => (
        <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noreferrer" className={item}><Icon d={d} /></a>
      ))}
      <Link href="/resume" aria-label="Resume" title="Resume" className={item}><Icon d={path.resume} /></Link>
      <span aria-hidden className="mx-1 h-6 w-px bg-line" />
      <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark theme" title="Theme" className={item}>
        <span className="theme-to-light">☀︎</span>
        <span className="theme-to-dark">☾︎</span>
      </button>
    </nav>
  );
}
