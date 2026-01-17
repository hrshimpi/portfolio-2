"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import AnimatedText from "./components/AnimatedText";
import Hero from "./components/Hero";

const fadeUp = {
  initial: { opacity: 1, y: 0 },
  whileInView: { opacity: 1, y: 0 },
};

const projects = [
  {
    title: "Orion · AI Analytics Platform",
    impact: "Agentic insights in seconds for structured data.",
    role: "Full-stack + AI integration, system architecture",
    image: "/images/orion.png",
    highlights: [
      "Gemini (Vertex AI) Q&A with multi-thread chat and local persistence.",
      "Interactive charts with analytics-ready schema validation.",
      "Backend in Go (Fiber), modular service design.",
    ],
    stack: ["React", "TypeScript", "Go", "Vertex AI", "GCP"],
  },
  {
    title: "Find Me Home · Rental Platform",
    impact: "Secure real-time rentals with verified listings.",
    role: "Full-stack engineer, security & real-time features",
    image: "/images/findmehome.png",
    highlights: [
      "Socket-based chat with user presence and notifications.",
      "Encrypted storage and RBAC for tenant/owner data.",
      "REST APIs optimized for search filters and location queries.",
    ],
    stack: ["Angular", "Node.js", "MongoDB", "Socket.io","JWT"],
  },
  {
    title: "Docify · Blockchain Storage",
    impact: "Tamper-proof document verification at scale.",
    role: "Backend + Web, architecture & security",
    image: "/images/Docify.jpeg",
    highlights: [
      "IPFS + blockchain verification for immutable records.",
      "Go-based APIs with deterministic hashing pipeline.",
      "Performance-tuned storage retrieval and caching.",
    ],
    stack: ["Go", "IPFS", "Blockchain", "JavaScript"],
  },
];

const skills = [
  {
    title: "Software Engineering",
    level: "Advanced",
    items: ["System Design", "API Architecture", "Data Modeling", "Observability"],
    score: "90%",
  },
  {
    title: "AI / Machine Learning",
    level: "Proficient",
    items: ["Computer Vision", "LLM Apps", "Model Evaluation", "Data Pipelines"],
    score: "78%",
  },
  {
    title: "Cloud & DevOps",
    level: "Advanced",
    items: ["GCP", "Terraform", "CI/CD", "Docker","Shell Scripting"],
    score: "88%",
  },
  {
    title: "Full-Stack Web",
    level: "Advanced",
    items: ["React", "Angular", "Node.js", "TypeScript", "Python", "Flask"],
    score: "85%",
  },
];

const experience = [
  {
    role: "Quantiphi · Platform Engineer",
    period: "Mar 2024 – Jul 2025",
    points: [
      "Automated CI/CD with Terraform + Cloud Build, cutting release time by 40%.",
      "Reduced cloud costs 20% via BigQuery and Composer optimization.",
      "Implemented Airflow task orchestration with alerts and retries.",
    ],
    tags: ["GCP", "Terraform", "CI/CD", "Airflow","DataFlow","BigQuery","Composer","Cloud Build","Cloud Run","Cloud Functions","Cloud Storage","Cloud SQL"],
  },
  {
    role: "Quantiphi · Framework Engineer Intern",
    period: "Jul 2023 – Feb 2024",
    points: [
      "Built backend APIs and frontend features for internal tracking tools.",
      "Delivered MERN POCs with scalable architecture and clean UX.",
    ],
    tags: ["MERN", "Frontend","GCP","AWS"],
  },
  {
    role: "Great Software Lab · Software Engineer Intern",
    period: "Dec 2022 – Jun 2023",
    points: [
      "Built MEAN-based hiring platform with secure auth flows.",
      "Improved throughput 20% by optimizing Node services.",
    ],
    tags: ["MEAN", "Node.js", "OAuth", "Unit Testing-Mocha", "Gitlab"],
  },  
];

const showcase = [
  {
    title: "ML Systems",
    description:
      "Delivered CV and LLM workflows with clean data pipelines, evaluation metrics, and deployment hooks.",
    metrics: ["+18% accuracy uplift", "Inference < 200ms"],
  },
  {
    title: "Cloud Architecture",
    description:
      "Designed GCP-native stacks with strong IAM governance, cost visibility, and multi-env pipelines.",
    metrics: ["20% lower costs", "99.6% image security"],
  },
  {
    title: "DevOps Pipelines",
    description:
      "Automated end-to-end deployment with Terraform, Cloud Build, and Docker policy checks.",
    metrics: ["40% faster releases", "Zero-downtime deploys"],
  },
];

const certifications = [
  {
    id: "119adfc8-82f6-435f-82f2-49c8be235f79",
    name: "Certification 1",
  },
  {
    id: "02be264e-690e-4c1e-b5fb-c46d556e2772",
    name: "Certification 2",
  },
  {
    id: "dc87a55d-6757-4cce-866c-cdbbaf0da7d6",
    name: "Certification 3",
  },
  {
    id: "bf95109e-7e07-48dc-a570-62b7bc5e6e8f",
    name: "Certification 4",
  },
  {
    id: "a83311d5-6071-4a57-8eb7-8ab495231f7d",
    name: "Certification 5",
  },
];

function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (submitStatus.type) {
      setSubmitStatus({ type: null, message: "" });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setSubmitStatus({
        type: "success",
        message: "Message sent successfully! I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Failed to send message. Please try again or email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.form
      className="card space-y-4 p-6 text-sm text-[color:var(--muted-strong)]"
      {...fadeUp}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      suppressHydrationWarning
    >
      <div>
        <label htmlFor="name" className="text-xs text-[color:var(--muted)]">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={formData.name}
          onChange={handleChange}
          className="mt-2 w-full rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-2 text-[color:var(--foreground)] placeholder:text-[color:var(--muted)] focus:border-cyan-400/60 focus:outline-none transition"
          placeholder="Your name"
          suppressHydrationWarning
        />
      </div>
      <div>
        <label htmlFor="email" className="text-xs text-[color:var(--muted)]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="mt-2 w-full rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-2 text-[color:var(--foreground)] placeholder:text-[color:var(--muted)] focus:border-cyan-400/60 focus:outline-none transition"
          placeholder="you@example.com"
          suppressHydrationWarning
        />
      </div>
      <div>
        <label htmlFor="message" className="text-xs text-[color:var(--muted)]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          value={formData.message}
          onChange={handleChange}
          className="mt-2 w-full rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-2 text-[color:var(--foreground)] placeholder:text-[color:var(--muted)] focus:border-cyan-400/60 focus:outline-none transition resize-none"
          rows={5}
          placeholder="Tell me about the role or project..."
          suppressHydrationWarning
        />
      </div>

      {submitStatus.type && (
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-3 rounded-lg text-xs ${
            submitStatus.type === "success"
              ? "bg-emerald-400/10 border border-emerald-400/30 text-emerald-300"
              : "bg-red-400/10 border border-red-400/30 text-red-300"
          }`}
        >
          {submitStatus.message}
        </motion.div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-cyan-400 px-5 py-3 text-xs font-semibold text-slate-900 transition hover:bg-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-cyan-400"
        suppressHydrationWarning
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
      <p className="text-xs text-[color:var(--muted)]">
        Prefer email?{" "}
        <a
          href="mailto:himanshu.shimpi.02@gmail.com"
          className="text-[color:var(--foreground)] hover:underline"
        >
          himanshu.shimpi.02@gmail.com
        </a>
      </p>
    </motion.form>
  );
}

function CertificationCard({ certId, index }: { certId: string; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const [iframeWidth, setIframeWidth] = useState(350);

  useEffect(() => {
    const updateWidth = () => {
      if (cardRef.current) {
        const cardWidth = cardRef.current.offsetWidth;
        // Account for padding (p-4 = 16px each side = 32px total)
        const availableWidth = cardWidth - 32;
        const newWidth = Math.max(300, Math.min(availableWidth, 350));
        setIframeWidth(newWidth);
        
        // Update the data attribute if badge element exists
        if (badgeRef.current) {
          badgeRef.current.setAttribute("data-iframe-width", newWidth.toString());
        }
      }
    };

    // Initial width calculation
    const timer = setTimeout(updateWidth, 100);
    
    window.addEventListener("resize", updateWidth);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  // Re-initialize Credly badges when width changes
  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).Credly && badgeRef.current) {
      // Small delay to ensure DOM is updated
      const timer = setTimeout(() => {
        (window as any).Credly.init();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [iframeWidth]);

  return (
    <motion.div
      ref={cardRef}
      className="card p-4 overflow-hidden bg-gradient-to-br from-[color:var(--surface)] to-[color:var(--surface-strong)]"
      {...fadeUp}
      viewport={{ once: true }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div
        ref={badgeRef}
        className="certification-card w-full"
        data-iframe-width={iframeWidth}
        data-iframe-height="240"
        data-share-badge-id={certId}
        data-share-badge-host="https://www.credly.com"
      />
    </motion.div>
  );
}

export default function HomePage() {
  // Suppress browser extension errors
  useEffect(() => {
    // Handle browser extension errors
    if (typeof window !== "undefined") {
      const originalError = console.error;
      console.error = (...args: any[]) => {
        // Filter out browser extension errors
        if (
          args[0]?.includes?.("runtime.lastError") ||
          args[0]?.includes?.("message port closed")
        ) {
          return; // Suppress these errors
        }
        originalError.apply(console, args);
      };

      // Ensure Credly script initializes badges after component mounts
      if ((window as any).Credly) {
        (window as any).Credly.init();
      }
    }
  }, []);

  return (
    <main className="relative overflow-hidden min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="absolute inset-0 -z-10 bg-grid opacity-20" />
      <div className="hero-orb orb-left" />
      <div className="hero-orb orb-right" />
      <nav className="glass-nav fixed left-0 right-0 top-0 z-20 border-b border-[color:var(--border)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="#home" className="font-display text-md md:text-lg font-bold text-[color:var(--foreground)] hover:opacity-80 transition">
            <span className="gradient-text">Himanshu Shimpi</span>
          </Link>
          <div className="hidden items-center gap-6 text-xs text-[color:var(--muted)] md:flex">
            <Link href="#about" className="hover:text-[color:var(--foreground)] transition">
              About
            </Link>
            <Link href="#skills" className="hover:text-[color:var(--foreground)] transition">
              Skills
            </Link>
            <Link href="#projects" className="hover:text-[color:var(--foreground)] transition">
            Experience
            </Link>
            <Link href="#experience" className="hover:text-[color:var(--foreground)] transition">
            Certifications
            </Link>
            <Link href="#showcase" className="hover:text-[color:var(--foreground)] transition">
              AI & Cloud
            </Link>
            <Link href="#certifications" className="hover:text-[color:var(--foreground)] transition">
              Projects
            </Link>
            <Link href="#contact" className="hover:text-[color:var(--foreground)] transition">
              Contact
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/resume"
              className="hidden rounded-full border border-[color:var(--border)] px-4 py-2 text-xs text-[color:var(--muted-strong)] hover:border-cyan-400/60 transition md:inline-flex"
            >
              View Resume
            </Link>
          </div>
        </div>
      </nav>

      <Hero
        name="Himanshu Shimpi"
        role="Software Engineer"
        tagline="Building systems that scale with"
        description="I design and ship production-grade platforms, intelligent data systems, and high-performance web experiences. I focus on measurable outcomes speed, reliability, and cost optimization."
        ctaProjects="View Projects"
        ctaResume="View Resume"
      />

      <section id="about" className="mx-auto max-w-6xl px-6 py-24">
        <motion.div className="space-y-4" initial="initial" whileInView="whileInView" viewport={{ once: true }} variants={fadeUp}>
          <h2 className="font-display text-3xl text-[color:var(--foreground)]">About Me</h2>
          <p className="max-w-xl text-sm text-[color:var(--muted)]">
            Systems-first engineer blending software, cloud, and AI to solve complex business problems.
          </p>
        </motion.div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <motion.div className="card p-6 text-sm text-[color:var(--muted-strong)]" {...fadeUp} viewport={{ once: true }}>
            <h3 className="mb-3 text-[color:var(--foreground)]">Professional Summary</h3>
            <p>
              CS graduate student at the University of Texas at Arlington with 2+ years of industry experience. I
              build scalable backend systems, cloud platforms, and full-stack products with a focus on reliability
              and speed.
            </p>
            <p className="mt-4">
              My engineering philosophy: design for scale, keep systems observable, and prioritize maintainability
              so teams can ship confidently.
            </p>
          </motion.div>
          <motion.div className="card p-6 text-sm text-[color:var(--muted-strong)]" {...fadeUp} viewport={{ once: true }}>
            <h3 className="mb-3 text-[color:var(--foreground)]">Focus Areas</h3>
            <ul className="space-y-2 text-[color:var(--muted)]">
              <li>System design and performance optimization</li>
              <li>Cloud-native infrastructure and automation</li>
              <li>AI/ML workflows and data pipelines</li>
              <li>Full-stack engineering with clean UX</li>
            </ul>
          </motion.div>
          <motion.div className="card p-6 text-sm text-[color:var(--muted-strong)]" {...fadeUp} viewport={{ once: true }}>
            <h3 className="mb-3 text-[color:var(--foreground)]">Quick Stats</h3>
            <div className="space-y-3 text-xs text-[color:var(--muted)]">
              <div className="flex items-center justify-between">
                <span>Years of Experience</span>
                <span className="text-[color:var(--foreground)]">2+</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Cloud Platforms</span>
                <span className="text-[color:var(--foreground)]">GCP, AWS</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Core Focus</span>
                <span className="text-[color:var(--foreground)]">AI · DevOps · Systems</span>
              </div>
            </div>
            <div className="mt-4 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-3 text-xs text-[color:var(--muted)]">
              University of Texas at Arlington
              <span className="mt-1 block text-[color:var(--muted)]">M.S. Computer Science</span>
              <span className="mt-1 block text-[color:var(--muted)]">Specialization: AIMl, Cloud & Big Data</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="skills" className="bg-[color:var(--surface)] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div className="space-y-4" initial="initial" whileInView="whileInView" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="font-display text-3xl text-[color:var(--foreground)]">Core Skills</h2>
            <p className="max-w-xl text-sm text-[color:var(--muted)]">
              Balanced expertise across systems, AI, cloud, and modern web stacks.
            </p>
          </motion.div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {skills.map((skill) => (
              <motion.div
                key={skill.title}
                className="card p-6"
                {...fadeUp}
                viewport={{ once: true }}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.35 }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg text-[color:var(--foreground)]">{skill.title}</h3>
                  <span className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs text-[color:var(--muted)]">
                    {skill.level}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-[color:var(--muted)]">
                  {skill.items.map((item) => (
                    <span key={item} className="rounded-full border border-[color:var(--border)] px-3 py-1">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-4 h-2 rounded-full bg-[color:var(--surface-strong)]">
                  <div className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" style={{ width: skill.score }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div className="space-y-4" initial="initial" whileInView="whileInView" viewport={{ once: true }} variants={fadeUp}>
            <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-xs text-cyan-300">
              Career Journey
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-[color:var(--foreground)]">Experience Timeline</h2>
            <p className="max-w-xl text-sm text-[color:var(--muted)] md:text-base">
              Impact-focused roles spanning platform engineering, full-stack delivery, and automation.
            </p>
          </motion.div>
          <div className="mt-16 relative">
            {/* Timeline Line - Always on left side */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400/40 via-purple-500/40 to-cyan-400/40 -translate-x-1/2 md:-translate-x-1/2" />
            
            {/* Timeline Items */}
            <div className="space-y-12 md:space-y-16">
              {experience.map((job, index) => {
                const isEven = index % 2 === 0;
                const isLeft = isEven;
                
                return (
                  <motion.div
                    key={job.role}
                    className="relative"
                    initial="initial"
                    whileInView="whileInView"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeUp}
                    transition={{ duration: 0.6 }}
                  >
                    {/* Timeline Dot - Left side on mobile, center on desktop */}
                    <div className="absolute left-0 md:left-1/2 top-0 md:top-0 -translate-x-1/2 md:-translate-x-1/2 z-10">
                      <motion.div
                        className="h-4 w-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 border-2 border-[color:var(--background)] shadow-lg"
                        whileHover={{ scale: 1.3 }}
                        transition={{ duration: 0.2 }}
                      />
                    </div>
                    
                    {/* Content Card Container */}
                    <div className={`relative pl-8 md:pl-0 ${
                      isLeft 
                        ? 'md:pr-[calc(50%+2rem)] md:text-right' 
                        : 'md:pl-[calc(50%+2rem)] md:text-left'
                    }`}>
                      {/* Date Badge - Above the card */}
                      <motion.div
                        className={`mb-4 ${isLeft ? 'md:text-right' : 'md:text-left'} text-left`}
                        initial={{ opacity: 1, y: 0 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3 }}
                      >
                        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-300 backdrop-blur-sm whitespace-nowrap">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {job.period}
                        </span>
                      </motion.div>
                      
                      {/* Content Card */}
                      <motion.div
                        className="card p-6 bg-gradient-to-br from-[color:var(--surface)] to-[color:var(--surface-strong)]"
                        whileHover={{ y: -4, scale: 1.01 }}
                        transition={{ duration: 0.3 }}
                      >
                        {/* Role Title */}
                        <h3 className="text-lg md:text-xl font-semibold text-[color:var(--foreground)] mb-4">
                          {job.role}
                        </h3>
                        
                        {/* Points */}
                        <ul className={`space-y-2.5 text-sm text-[color:var(--muted)] ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                          {job.points.map((point, pointIndex) => (
                            <motion.li
                            key={point}
                            className={`flex items-start gap-2 ${isLeft ? 'md:flex-row-reverse' : ''}`}
                            initial={{ opacity: 1, x: 0 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3 }}
                          >
                              <span className="text-cyan-400 mt-1 flex-shrink-0">▸</span>
                              <span>{point}</span>
                            </motion.li>
                          ))}
                        </ul>
                        
                        {/* Tags */}
                        <div className={`mt-5 flex flex-wrap gap-2 text-[11px] ${isLeft ? 'md:justify-end' : 'md:justify-start'} justify-start`}>
                          {job.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-1 text-[color:var(--muted)] hover:border-cyan-400/50 transition"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="certifications" className="bg-[color:var(--surface)] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div className="space-y-4" initial="initial" whileInView="whileInView" viewport={{ once: true }} variants={fadeUp}>
            <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-xs text-cyan-300">
              Credentials
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-[color:var(--foreground)]">Certifications</h2>
            <p className="max-w-xl text-sm text-[color:var(--muted)] md:text-base">
              Professional certifications validating expertise in cloud platforms, AI/ML, and software engineering.
            </p>
          </motion.div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, index) => (
              <CertificationCard key={cert.id} certId={cert.id} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section id="showcase" className="mx-auto max-w-6xl px-6 py-24">
        <motion.div className="space-y-4" initial="initial" whileInView="whileInView" viewport={{ once: true }} variants={fadeUp}>
          <h2 className="font-display text-3xl text-[color:var(--foreground)]">AI & Cloud Showcase</h2>
          <p className="max-w-xl text-sm text-[color:var(--muted)]">
            Deep technical work in ML pipelines, cloud architecture, and DevOps automation.
          </p>
        </motion.div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {showcase.map((item) => (
            <motion.div
              key={item.title}
              className="card p-6 text-sm text-[color:var(--muted-strong)]"
              {...fadeUp}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-base font-semibold text-[color:var(--foreground)]">{item.title}</h3>
              <p className="mt-2 text-xs text-[color:var(--muted)]">{item.description}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-emerald-300">
                {item.metrics.map((metric) => (
                  <span key={metric} className="rounded-full border border-emerald-500/30 px-3 py-1">
                    {metric}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="projects" className="bg-[color:var(--surface)] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div className="space-y-4" initial="initial" whileInView="whileInView" viewport={{ once: true }} variants={fadeUp}>
          <h2 className="font-display text-3xl text-[color:var(--foreground)]">Featured Projects</h2>
          <p className="max-w-xl text-sm text-[color:var(--muted)]">
            Systems with measurable impact, modern architecture, and production-grade execution.
          </p>
        </motion.div>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              className="card overflow-hidden"
              {...fadeUp}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ duration: 0.35 }}
            >
              <div className="relative h-44 bg-gradient-to-br from-cyan-400/20 via-transparent to-purple-500/20">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="space-y-3 p-5 text-sm text-[color:var(--muted-strong)]">
                <div>
                  <h3 className="text-base font-semibold text-[color:var(--foreground)]">{project.title}</h3>
                  <p className="text-xs text-cyan-300">{project.impact}</p>
                </div>
                <p className="text-xs text-[color:var(--muted)]">Role: {project.role}</p>
                <ul className="space-y-2 text-xs text-[color:var(--muted)]">
                  {project.highlights.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 text-[11px] text-[color:var(--muted)]">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-[color:var(--border)] px-3 py-1">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
          <motion.article
            className="card flex flex-col justify-between p-6 text-sm text-[color:var(--muted-strong)]"
            {...fadeUp}
            viewport={{ once: true }}
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ duration: 0.35 }}
          >
            <div>
              <h3 className="text-base font-semibold text-[color:var(--foreground)]">Sign Language → Text</h3>
              <p className="text-xs text-cyan-300">Real-time CV inference for accessibility.</p>
              <ul className="mt-4 space-y-2 text-xs text-[color:var(--muted)]">
                <li>• OpenCV preprocessing and CNN pipeline for fast inference.</li>
                <li>• Hunspell-based corrections with improved prediction accuracy.</li>
                <li>• Expanded dataset and tuning for higher recall.</li>
              </ul>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-[color:var(--muted)]">
              {["Python", "OpenCV", "CNN", "NLP"].map((tech) => (
                <span key={tech} className="rounded-full border border-[color:var(--border)] px-3 py-1">
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
        <motion.div className="space-y-4" initial="initial" whileInView="whileInView" viewport={{ once: true }} variants={fadeUp}>
          <h2 className="font-display text-3xl text-[color:var(--foreground)]">Let's Build Something Exceptional</h2>
          <p className="max-w-xl text-sm text-[color:var(--muted)]">
            Open to full-time roles, impactful collaborations, and high-bar engineering teams.
          </p>
        </motion.div>
        <div className="mt-10 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <ContactFormSection />
          <motion.div className="card p-6 text-sm text-[color:var(--muted-strong)]" {...fadeUp} viewport={{ once: true }}>
            <h3 className="text-base font-semibold text-[color:var(--foreground)]">Connect</h3>
            <p className="mt-2 text-xs text-[color:var(--muted)]">
              Reach out for opportunities in software engineering, AI, cloud, or full-stack delivery.
            </p>
            <div className="mt-6 space-y-3 text-xs text-[color:var(--muted-strong)]">
              <a href="https://www.linkedin.com/in/himanshu-shimpi02/" target="_blank" rel="noreferrer" className="block hover:text-[color:var(--foreground)] transition">
                LinkedIn
              </a>
              <a href="https://github.com/hrshimpi" target="_blank" rel="noreferrer" className="block hover:text-[color:var(--foreground)] transition">
                GitHub
              </a>
              <Link href="/resume" className="block hover:text-[color:var(--foreground)] transition">
                View Resume
              </Link>
              <a href="/resume/Himanshu_Shimpi_Resume.pdf" download className="block hover:text-[color:var(--foreground)] transition">
                Download PDF
              </a>
            </div>
            <div className="mt-6 text-xs text-[color:var(--muted)]">
              <p>Dallas–Fort Worth, TX</p>
              <p>Open to relocation & remote</p>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-[color:var(--border)] px-6 py-10 text-xs text-[color:var(--muted)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[color:var(--foreground)]">Himanshu Shimpi</p>
            <p>Software Engineer · AI · Cloud · Full-Stack</p>
          </div>
          <div className="flex gap-4">
            <Link href="#projects" className="hover:text-[color:var(--foreground)] transition">Projects</Link>
            <Link href="#experience" className="hover:text-[color:var(--foreground)] transition">Experience</Link>
            <Link href="#contact" className="hover:text-[color:var(--foreground)] transition">Contact</Link>
          </div>
          <span>© 2026 Himanshu Shimpi</span>
        </div>
      </footer>
    </main>
  );
}
