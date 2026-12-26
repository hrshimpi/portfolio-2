"use client";

import { useState } from "react";

const field = "mt-1 w-full rounded-xl border border-line bg-page px-4 py-3 text-base text-heading focus:border-cyan";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-outline"
      onClick={async () => {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      form.reset();
      setStatus("sent");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-card/75 p-6">
      <label className="block text-sm text-muted">Name<input className={field} name="name" autoComplete="name" required maxLength={100} /></label>
      <label className="mt-4 block text-sm text-muted">Email<input className={field} name="email" type="email" autoComplete="email" required maxLength={200} /></label>
      <label className="mt-4 block text-sm text-muted">Message<textarea className={field} name="message" rows={5} required maxLength={5000} /></label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button type="submit" className="btn btn-primary mt-5 w-full" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
      <p role="status" className={`mt-3 text-sm ${status === "error" ? "text-red-300" : "text-ok"}`}>
        {status === "sent" && "Message sent. Thank you, I'll reply soon."}
        {status === "error" && `${error}. Please email me directly instead.`}
      </p>
    </form>
  );
}
