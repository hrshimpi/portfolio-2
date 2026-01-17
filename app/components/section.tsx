"use client";

import * as React from "react";
import { motion } from "framer-motion";

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export function Section({ id, eyebrow, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="relative scroll-mt-24 py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-6xl px-6"
      >
        <div className="mb-10 flex flex-col gap-4">
          {eyebrow ? (
            <span className="w-fit rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted-strong)]">
              {eyebrow}
            </span>
          ) : null}
          <h2 className="text-3xl font-semibold tracking-tight text-[color:var(--foreground)] sm:text-4xl [font-family:var(--font-display)]">
            {title}
          </h2>
          {subtitle ? (
            <p className="max-w-2xl text-base leading-relaxed text-[color:var(--muted)]">
              {subtitle}
            </p>
          ) : null}
        </div>
        {children}
      </motion.div>
    </section>
  );
}
