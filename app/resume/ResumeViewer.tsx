"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Draws the PDF onto canvases with pdf.js. An <iframe> only works where the browser has a
 * built-in PDF viewer, which most phone and in-app browsers do not.
 */
export default function ResumeViewer({ src }: { src: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;

    async function draw() {
      // The legacy build also runs on older phone browsers
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url).toString();
      const pdf = await pdfjs.getDocument({ url: src }).promise;
      const canvases: HTMLCanvasElement[] = [];

      for (let n = 1; n <= pdf.numPages; n++) {
        const page = await pdf.getPage(n);
        // Drawn large once, then scaled by CSS, so it stays sharp when resized or zoomed
        const viewport = page.getViewport({ scale: 3 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.className = "block h-auto w-full rounded-lg border border-line bg-white shadow-sm";
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", `Resume page ${n} of ${pdf.numPages}`);
        await page.render({ canvas, viewport }).promise;
        canvases.push(canvas);
      }

      if (cancelled) return;
      container.current?.replaceChildren(...canvases);
      setStatus("ready");
    }

    draw().catch((error) => {
      console.error("Could not draw the resume:", error);
      if (!cancelled) setStatus("error");
    });
    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <>
      {status !== "ready" && (
        <p role="status" className="py-10 text-center text-muted">
          {status === "loading" ? "Loading resume…" : <>The preview could not load. <a className="link underline" href={src}>Open the PDF</a></>}
        </p>
      )}
      <div ref={container} className="mx-auto w-full max-w-3xl space-y-4" />
    </>
  );
}
