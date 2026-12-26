import Image from "next/image";
import Link from "next/link";
import ContactForm, { CopyEmail } from "./components/ContactForm";
import Dock from "./components/Dock";
import Reveal from "./components/Reveal";
import ThemeToggle from "./components/ThemeToggle";
import {
  certifications, education, email, experience, github, moreProjects, projects, skills,
} from "@/lib/content";

const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-1.5">{items.map((c) => <li key={c} className="chip">{c}</li>)}</ul>
);

/** Centered pill heading between two hairlines */
function Divider({ label, title, sub }: { label: string; title: string; sub: string }) {
  return (
    <Reveal className="mb-8 text-center">
      <div className="flex items-center gap-4">
        <span aria-hidden className="h-px flex-1 bg-line" />
        <p className="rounded-full bg-heading px-4 py-1 text-sm font-medium text-page">{label}</p>
        <span aria-hidden className="h-px flex-1 bg-line" />
      </div>
      <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-lg text-muted">{sub}</p>
    </Reveal>
  );
}

const cards = [...projects, ...moreProjects.map((p) => ({ ...p, bullets: [] as string[], flow: [] as string[] }))];

export default function Home() {
  return (
    <>
      <div aria-hidden className="dots pointer-events-none absolute inset-x-0 top-0 h-28" />
      <ThemeToggle showLabel className="absolute right-4 top-4 z-10 min-h-11 rounded-full border border-line bg-card px-4 text-sm font-medium text-heading hover:border-heading" />
      <main id="top" className="relative mx-auto flex max-w-2xl flex-col gap-14 px-6 pb-32 pt-14 sm:pt-24">
        <section>
          <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="rise">
              <h1 className="text-4xl font-semibold tracking-tighter sm:text-5xl">Hi, I&apos;m Himanshu</h1>
              <p className="mt-3 max-w-md text-lg text-muted">Platform / Cloud Engineer. I build cloud platforms and AI systems that teams can ship on with confidence.</p>
            </div>
            <Image src="/images/headshot.jpg" alt="Himanshu Shimpi" width={800} height={1000} priority sizes="128px" className="rise h-28 w-28 shrink-0 rounded-full border border-line object-cover object-top shadow-lg ring-4 ring-alt sm:h-32 sm:w-32" />
          </div>
          <p className="rise mt-5 flex flex-wrap items-center gap-x-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2 text-body">
              <span aria-hidden className="pulse-dot h-2 w-2 rounded-full bg-ok" />Open to full-time roles
            </span>
            <span>Dallas–Fort Worth, TX · relocation &amp; remote</span>
          </p>
          <div className="rise mt-5 flex flex-wrap gap-3">
            <Link href="/resume" className="btn btn-primary">View Resume <span aria-hidden>→</span></Link>
            <a href="#contact" className="btn btn-outline">Contact me</a>
          </div>
        </section>

        <section>
          <Reveal>
            <h2 className="text-xl font-bold">About</h2>
            <p className="mt-3 text-muted">
              Platform engineer with 2+ years of industry experience. At <strong className="font-medium text-heading">Quantiphi</strong> I automated GCP infrastructure for an enterprise data migration and built a GenAI RAG chatbot on AWS Bedrock. Now pursuing my <strong className="font-medium text-heading">M.S. in Computer Science at UT Arlington</strong> (May 2027), focused on cloud, data and AI infrastructure.
            </p>
          </Reveal>
        </section>

        <section id="experience">
          <Reveal>
            <h2 className="mb-5 text-xl font-bold">Work Experience</h2>
          </Reveal>
          <div className="space-y-5">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 0.08}>
                <details open={i === 0}>
                  <summary className="flex items-center gap-3">
                    <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-alt font-semibold text-heading">{job.company[0]}</span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 font-semibold text-heading">{job.company}<span aria-hidden className="chevron text-muted transition-transform">›</span></span>
                      <span className="block text-sm text-muted">{job.title}</span>
                    </span>
                    <span className="shrink-0 text-right text-xs tabular-nums text-muted">{job.dates}</span>
                  </summary>
                  <div className="mt-3 sm:pl-[52px]">
                    {job.roles.length > 1 && <p className="mb-2 text-xs text-muted">{job.roles.join("  |  ")}</p>}
                    <ul className="mb-3 list-disc space-y-1.5 pl-5 text-sm text-muted">{job.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                    <Chips items={job.chips} />
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="work">
          <Divider label="My Projects" title="Check out my work" sub="Research and full-stack products I have built." />
          <div className="grid gap-4 sm:grid-cols-2">
            {cards.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.08} className={`h-full ${i === cards.length - 1 && cards.length % 2 ? "sm:col-span-2" : ""}`}>
                <article className="card flex h-full flex-col overflow-hidden">
                  <div className="h-36 shrink-0 overflow-hidden border-b border-line bg-alt">
                    {p.image ? (
                      <Image src={p.image.src} alt={p.image.alt} width={1400} height={666} sizes="(min-width: 640px) 310px, 100vw" className="h-full w-full object-cover object-top" />
                    ) : (
                      <p className="flex h-full items-center justify-center px-5 text-center font-mono text-xs leading-6 text-muted">
                        {p.flow.length ? p.flow.join(" → ") : p.stack.slice(0, 4).join(" · ")}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <h3 className="font-semibold leading-snug">{p.title}</h3>
                    <p className="text-xs text-muted">{p.category}</p>
                    <p className="text-sm text-muted">{p.problem}</p>
                    {p.bullets.length > 0 && (
                      <details className="text-sm">
                        <summary className="font-medium text-heading">How it works <span aria-hidden className="chevron inline-block transition-transform">›</span></summary>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-muted">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                      </details>
                    )}
                    <div className="mt-auto space-y-3 pt-2">
                      <Chips items={p.stack} />
                      {"repo" in p && <a className="link inline-block text-sm font-medium" href={`${github}/${p.repo}`} target="_blank" rel="noreferrer">Source on GitHub ↗︎</a>}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section>
          <Reveal>
            <h2 className="mb-5 text-xl font-bold">Education</h2>
            <ul className="space-y-5">
              {education.map((e) => (
                <li key={e.school} className="flex items-center gap-3">
                  <Image src={e.logo} alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full border border-line bg-white object-contain p-1" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">{e.school}</h3>
                    <p className="text-sm text-muted">{e.degree} · {e.detail}</p>
                  </div>
                  <p className="shrink-0 text-xs tabular-nums text-muted">{e.dates}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section>
          <Reveal>
            <h2 className="mb-4 text-xl font-bold">Certifications</h2>
            <ul className="space-y-3">
              {certifications.map((c) => (
                <li key={c.url} className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-semibold">{c.name}</h3>
                    <p className="text-sm text-muted">
                      <span className={c.status === "Active" ? "font-medium text-accent" : ""}>{c.status}</span>
                      {c.dates && ` · ${c.dates}`}
                    </p>
                  </div>
                  <a className="link shrink-0 text-sm" href={c.url} target="_blank" rel="noreferrer" aria-label={`Verify ${c.name} on Credly`}>Verify ↗︎</a>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section>
          <Reveal>
            <h2 className="mb-4 text-xl font-bold">Skills</h2>
            <div className="space-y-4">
              {skills.map(([group, list]) => (
                <div key={group}>
                  <h3 className="mb-2 font-mono text-xs uppercase tracking-wider text-muted">{group}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {list.split(", ").map((s) => <li key={s} className="rounded-xl border border-line px-3 py-1 text-sm font-medium text-heading">{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="contact">
          <Divider label="Contact" title="Get in touch" sub="I'm open to Platform, Cloud, DevOps, Data and AI infrastructure roles. Email is the fastest way to reach me." />
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
              <a className="link break-all" href={`mailto:${email}`}>{email}</a>
              <CopyEmail email={email} />
            </div>
            <ContactForm />
          </Reveal>
        </section>

        <footer className="text-center text-sm text-muted">© 2026 Himanshu Shimpi</footer>
      </main>
      <Dock />
    </>
  );
}
