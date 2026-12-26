import Image from "next/image";
import ContactForm, { CopyEmail } from "./components/ContactForm";
import Nav from "./components/Nav";
import Reveal from "./components/Reveal";
import Sidebar from "./components/Sidebar";
import {
  certifications, education, email, experience, github, linkedin, moreProjects, navLinks, pastCertifications, projects, proof, skills, type Project,
} from "@/lib/content";
import { resumeFile } from "@/lib/resume";

function Heading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal className="mb-10">
      <span aria-hidden className="rule gradient" />
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2">{title}</h2>
      {sub && <p className="mt-3 max-w-2xl text-muted">{sub}</p>}
    </Reveal>
  );
}

const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">{items.map((c) => <li key={c} className="chip">{c}</li>)}</ul>
);

function Visual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="w-full overflow-hidden rounded-xl border border-line bg-page">
        <div aria-hidden className="flex gap-1.5 border-b border-line bg-alt px-3 py-2.5">
          {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-slate-600" />)}
        </div>
        <div className="overflow-hidden">
          <Image src={project.image.src} alt={project.image.alt} width={1400} height={666} sizes="(min-width: 640px) 180px, 100vw" className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]" />
        </div>
      </div>
    );
  }
  return (
    <div className="w-full rounded-xl border border-line bg-page p-3">
      <p className="mb-3 font-mono text-[11px] leading-4 text-muted">Research prototype · simulated devices</p>
      <ol className="flex flex-col items-center gap-1 font-mono text-[11px] leading-4 text-heading">
        {project.flow.map((node, i) => (
          <li key={node} className="flex w-full flex-col items-center gap-1">
            {i > 0 && <span aria-hidden className="text-cyan">↓</span>}
            <span className="w-full rounded-lg border border-cyan/30 bg-card px-2 py-1.5 text-center">{node}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="lg:hidden"><Nav /></div>
      <div aria-hidden className="blueprint pointer-events-none fixed inset-0" />
      <div aria-hidden className="pointer-events-none fixed -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-cyan/12 blur-[120px]" />
      <div className="wrap relative lg:grid lg:grid-cols-[5fr_7fr] lg:gap-14">
      <Sidebar />
      <main>
        <section aria-label="Highlights" className="border-y border-line py-6 lg:border-t-0 lg:pt-10">
          <p className="mb-5 text-muted">Platform engineer with 2+ years of industry experience. At Quantiphi I automated GCP infrastructure for an enterprise data migration and built a GenAI RAG chatbot on AWS Bedrock. Now pursuing my M.S. in Computer Science at UT Arlington, focused on cloud, data and AI infrastructure.</p>
          <ul className="grid grid-cols-2 gap-4">
            {proof.map(([big, small]) => (
              <li key={big} className="rounded-xl border border-line bg-card/75 p-4">
                <p className="font-mono text-sm font-semibold uppercase tracking-wider text-cyan">{big}</p>
                <p className="mt-1 text-sm text-muted">{small}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="section">
          <div>
            <Heading eyebrow="Selected work" title="Systems I've designed and built" sub="Research and full-stack products, with the architecture behind each." />
            <div className="space-y-6">
              {projects.map((p, i) => (
                <Reveal key={p.repo} delay={i * 0.08}>
                  <article className="card group grid gap-5 p-5 sm:grid-cols-[180px_1fr]">
                    <div className="self-start"><Visual project={p} /></div>
                    <div>
                      <p className="eyebrow">{p.category}</p>
                      <h3 className="mt-2 text-xl font-bold md:text-[1.35rem]">{p.title}</h3>
                      <p className="mt-2 text-body">{p.problem}</p>
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.95rem] text-muted marker:text-cyan">
                        {p.bullets.map((b) => <li key={b}>{b}</li>)}
                      </ul>
                                            <div className="mt-4"><Chips items={p.stack} /></div>
                      <a className="btn btn-outline mt-5" href={`${github}/${p.repo}`} target="_blank" rel="noreferrer">View on GitHub <span aria-hidden>↗︎</span></a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10">
              <h3 className="text-lg font-semibold">More projects</h3>
              <ul className="mt-4 grid gap-4 md:grid-cols-2">
                {moreProjects.map((p) => (
                  <li key={p.repo} className="border-l-2 border-line pl-4">
                    <a className="link font-semibold" href={`${github}/${p.repo}`} target="_blank" rel="noreferrer">{p.name} ↗︎</a>
                    <p className="text-sm text-muted">{p.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="experience" className="section">
          <div>
            <Heading eyebrow="Experience" title="Where I've worked" />
            <ol className="border-l border-line">
              {experience.map((job) => (
                <li key={job.company} className="relative pb-10 pl-6 last:pb-0 md:pl-8">
                  <span aria-hidden className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-cyan" />
                  <Reveal>
                    <div className="flex flex-col md:flex-row-reverse md:items-baseline md:justify-between">
                      <p className="font-mono text-xs text-muted">{job.dates}</p>
                      <h3 className="text-xl font-semibold">{job.company}</h3>
                    </div>
                    <ul className="mt-1">
                      {job.roles.map((r) => <li key={r} className="text-sm font-medium text-cyan">{r}</li>)}
                    </ul>
                    <ul className="mb-4 mt-3 max-w-3xl list-disc space-y-2 pl-5 marker:text-muted">
                      {job.bullets.map((b) => <li key={b}>{b}</li>)}
                    </ul>
                    <Chips items={job.chips} />
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="certifications" className="section">
          <div>
            <Heading eyebrow="Certifications" title="Verified credentials" />
            <div className="grid gap-5 md:grid-cols-2">
              {certifications.map((c, i) => (
                <Reveal key={c.url} delay={i * 0.08}>
                  <article className="card p-6">
                    <p className="font-mono text-xs uppercase tracking-wider text-muted">Google Cloud</p>
                    <h3 className="mt-2 text-xl font-semibold">{c.name}</h3>
                    <a className="link mt-4 inline-block text-sm" href={c.url} target="_blank" rel="noreferrer" aria-label={`Verify ${c.name} on Credly`}>Verify on Credly ↗︎</a>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8">
              <h3 className="font-mono text-sm uppercase tracking-wider">Previously earned (expired)</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {pastCertifications.map((c) => <li key={c} className="chip">{c}</li>)}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="skills" className="section">
          <div>
            <Heading eyebrow="Skills" title="What I work with" />
            <div className="space-y-7">
              {skills.map(([group, list]) => (
                <Reveal key={group} className="grid gap-3">
                  <h3 className="font-mono text-sm uppercase tracking-wider">{group}</h3>
                  <Chips items={list.split(", ")} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section">
          <div>
            <Heading eyebrow="Education" title="Where I studied" />
            <ul className="divide-y divide-line border-y border-line">
              {education.map((e) => (
                <li key={e.degree} className="flex flex-col gap-1 py-5 md:flex-row md:justify-between">
                  <div>
                    <h3 className="font-semibold">{e.degree} — {e.school}</h3>
                    <p className="text-sm text-muted">{e.detail}</p>
                  </div>
                  <p className="font-mono text-xs text-muted">{e.dates}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="section">
          <div>
            <Heading eyebrow="Contact" title="Let's build something reliable." sub="I'm open to Platform, Cloud, DevOps, Data and AI infrastructure roles. The fastest way to reach me is email. I usually reply within a day." />
            <div className="grid gap-6">
              <div className="rounded-2xl border border-line bg-card/75 p-6">
                <p className="eyebrow">Email</p>
                <a className="link mt-2 block break-all text-lg" href={`mailto:${email}`}>{email}</a>
                <div className="mt-4"><CopyEmail email={email} /></div>
                <p className="mt-6 flex gap-6">
                  <a className="link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗︎</a>
                  <a className="link" href={github} target="_blank" rel="noreferrer">GitHub ↗︎</a>
                </p>
                <p className="mt-4 text-sm text-muted">Dallas–Fort Worth, TX · Open to relocation &amp; remote</p>
                <a className="btn btn-outline mt-6" href={resumeFile} target="_blank" rel="noreferrer">Download Resume (PDF)</a>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      </div>
      <footer className="relative border-t border-line py-10">
        <div className="wrap flex flex-col gap-4 text-sm md:flex-row md:justify-between">
          <div>
            <p className="text-heading">© 2026 Himanshu Shimpi</p>
            <p className="text-muted">Platform / Cloud Engineer · AI Infrastructure</p>
            <p className="mt-2 text-muted">Built with Next.js &amp; Tailwind CSS.</p>
          </div>
          <p className="flex flex-wrap items-start gap-5">
            {navLinks.filter(([id]) => ["work", "experience", "contact"].includes(id)).map(([id, label]) => (
              <a key={id} className="link" href={`#${id}`}>{label}</a>
            ))}
            <a className="link" href={github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </div>
      </footer>
    </>
  );
}
