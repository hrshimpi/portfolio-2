"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const GOOGLE_DRIVE_FILE_ID = "1HCH8yyUdHkWJ5D0E0bIP2xAvGRHCuUbp";
const GOOGLE_DRIVE_VIEWER_URL = `https://drive.google.com/file/d/${GOOGLE_DRIVE_FILE_ID}/preview`;
const GOOGLE_DRIVE_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${GOOGLE_DRIVE_FILE_ID}`;
const GOOGLE_DRIVE_VIEW_URL = `https://drive.google.com/file/d/${GOOGLE_DRIVE_FILE_ID}/view?usp=drive_link`;

export default function ResumePage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for PDF
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleDownload = () => {
    window.open(GOOGLE_DRIVE_DOWNLOAD_URL, "_blank");
  };

  const handleOpenInDrive = () => {
    window.open(GOOGLE_DRIVE_VIEW_URL, "_blank");
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[color:var(--border)] bg-[color:var(--background)]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="font-display text-md md:text-lg font-bold text-[color:var(--foreground)] hover:opacity-80 transition"
          >
            <span className="gradient-text">Himanshu Shimpi</span>
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-2 text-xs font-semibold text-[color:var(--muted-strong)] hover:border-cyan-400/60 hover:text-[color:var(--foreground)] transition"
            >
              Download
            </button>
            <button
              onClick={handleOpenInDrive}
              className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-2 text-xs font-semibold text-[color:var(--muted-strong)] hover:border-cyan-400/60 hover:text-[color:var(--foreground)] transition"
            >
              Open in Drive
            </button>
            <Link
              href="/"
              className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-2 text-xs font-semibold text-[color:var(--muted-strong)] hover:border-cyan-400/60 hover:text-[color:var(--foreground)] transition"
            >
              Back to Portfolio
            </Link>
          </div>
        </div>
      </header>

      {/* PDF Viewer Container */}
      <main className="mx-auto max-w-7xl px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Title and Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-[color:var(--foreground)]">
                Resume
              </h1>
              <p className="mt-2 text-sm text-[color:var(--muted)]">
                Software Engineer · AI · Cloud · Full-Stack
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download
              </button>
              <button
                onClick={handleOpenInDrive}
                className="flex items-center gap-2 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-2 text-sm font-semibold text-[color:var(--muted-strong)] transition hover:border-cyan-400/60 hover:text-[color:var(--foreground)]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Open in Drive
              </button>
            </div>
          </div>

          {/* PDF Viewer */}
          <div className="card overflow-hidden p-0">
            {isLoading ? (
              <div className="flex min-h-[800px] items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-cyan-400/20 border-t-cyan-400" />
                  <p className="text-sm text-[color:var(--muted)]">Loading resume...</p>
                </div>
              </div>
            ) : (
              <div className="relative">
                <iframe
                  src={GOOGLE_DRIVE_VIEWER_URL}
                  className="h-[calc(100vh-200px)] min-h-[800px] w-full border-0"
                  title="Resume PDF Viewer"
                  allow="autoplay"
                  onLoad={() => setIsLoading(false)}
                />
                {/* Fallback if Google Drive doesn't load */}
                <div className="absolute inset-0 flex items-center justify-center bg-[color:var(--background)] opacity-0 pointer-events-none iframe-fallback">
                  <div className="text-center space-y-4">
                    <p className="text-sm text-[color:var(--muted)]">Unable to display PDF in browser.</p>
                    <div className="flex gap-3 justify-center">
                      <button
                        onClick={handleOpenInDrive}
                        className="rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-300"
                      >
                        Open in Google Drive
                      </button>
                      <button
                        onClick={handleDownload}
                        className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-6 py-3 text-sm font-semibold text-[color:var(--muted-strong)] transition hover:border-cyan-400/60"
                      >
                        Download PDF
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-6 py-4 text-sm text-[color:var(--muted)]">
            <div className="flex flex-wrap gap-6">
              <a
                href="mailto:himanshu.shimpi.02@gmail.com"
                className="hover:text-[color:var(--foreground)] transition"
              >
                himanshu.shimpi.02@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/himanshu-shimpi02/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[color:var(--foreground)] transition"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/hrshimpi"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[color:var(--foreground)] transition"
              >
                GitHub
              </a>
            </div>
            <p className="text-xs text-[color:var(--muted)]">
              Last updated: {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
