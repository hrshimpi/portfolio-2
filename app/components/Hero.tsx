import Image from "next/image";
import Link from "next/link";
import { email, github, linkedin } from "@/lib/content";

const step = (i: number) => ({ animationDelay: `${i * 0.07}s` });

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-cyan/12 blur-[120px]" />
      <div className="wrap relative grid items-center gap-10 pb-12 pt-24 md:grid-cols-[55fr_45fr] md:pb-16 md:pt-28">
        <div>
          <p className="eyebrow rise" style={step(0)}>Platform / Cloud Engineer — AI Infrastructure</p>
          <div className="rise mt-4 flex items-center gap-4" style={step(1)}>
            <Image src="/images/headshot.jpg" alt="" width={80} height={100} className="h-20 w-16 shrink-0 rounded-xl border border-cyan/40 object-cover md:hidden" />
            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">Himanshu Shimpi</h1>
          </div>
          <span className="gradient rise mt-4 block h-1 w-20 rounded-full" style={step(1)} />
          <p className="rise mt-5 text-lg text-heading md:text-[1.3rem]" style={step(2)}>
            I build cloud platforms and AI systems that teams can ship on with confidence.
          </p>
          <p className="rise mt-4 text-[0.95rem] text-muted md:text-base" style={step(3)}>
            Platform engineer with 2+ years of industry experience. At Quantiphi I automated GCP infrastructure for an enterprise data migration and built a GenAI RAG chatbot on AWS Bedrock. Now pursuing my M.S. in Computer Science at UT Arlington (May 2027), focused on cloud, data and AI infrastructure.
          </p>
          <p className="rise mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted" style={step(4)}>
            <span>Dallas–Fort Worth, TX</span>
            <span>Open to relocation &amp; remote</span>
            <span className="inline-flex items-center gap-2 text-body">
              <span aria-hidden className="pulse-dot h-2 w-2 rounded-full bg-ok" />Open to full-time roles
            </span>
          </p>
          <div className="rise mt-6 flex flex-wrap gap-3" style={step(5)}>
            <Link href="/resume" className="btn btn-primary">View Resume <span aria-hidden>→</span></Link>
            <a href="#work" className="btn btn-outline">View Selected Work</a>
          </div>
          <p className="rise mt-4 flex gap-6 text-sm" style={step(6)}>
            <a className="link" href={github} target="_blank" rel="noreferrer">GitHub ↗︎</a>
            <a className="link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗︎</a>
            <a className="link" href={`mailto:${email}`}>Email ↗︎</a>
          </p>
        </div>
        <div className="rise relative mx-auto hidden w-full max-w-[380px] md:block" style={step(2)}>
          <Image src="/images/headshot.jpg" alt="Himanshu Shimpi" width={800} height={1000} priority sizes="380px" className="h-auto w-full rounded-2xl border border-cyan/40 shadow-[0_0_60px_rgba(34,211,238,0.18)]" />
          <p className="absolute -bottom-3 -left-3 rounded-xl border border-line bg-card px-4 py-2 font-mono text-xs text-heading">M.S. CS · UT Arlington &apos;27</p>
        </div>
      </div>
    </section>
  );
}
