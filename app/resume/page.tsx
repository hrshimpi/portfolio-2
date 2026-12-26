import type { Metadata } from "next";
import Link from "next/link";
import { hasLocalResume, resumeEmbed, resumeFile } from "@/lib/resume";
import ResumeViewer from "./ResumeViewer";

export const metadata: Metadata = { title: "Resume | Himanshu Shimpi" };

export default function ResumePage() {
  return (
    <main className="wrap flex min-h-screen flex-col gap-4 py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Himanshu Shimpi | Resume</h1>
        <div className="flex flex-wrap gap-3">
          <a className="btn btn-primary" href={resumeFile} {...(hasLocalResume ? { download: true } : { target: "_blank", rel: "noreferrer" })}>
            Download PDF
          </a>
          {hasLocalResume && <a className="btn btn-outline" href={resumeFile} target="_blank" rel="noreferrer">Open PDF</a>}
          <Link className="btn btn-outline" href="/">Back to portfolio</Link>
        </div>
      </div>
      {hasLocalResume ? (
        <ResumeViewer src={resumeFile} />
      ) : (
        <iframe src={resumeEmbed} title="Resume of Himanshu Shimpi" className="min-h-[75vh] w-full flex-1 rounded-2xl border border-line bg-card" />
      )}
    </main>
  );
}
