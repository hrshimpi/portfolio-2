"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import AnimatedText from "./AnimatedText";

/**
 * Architecture graph node positions (normalized 0-1 coordinates)
 */
const ARCH_NODES = [
  { id: "api", x: 0.15, y: 0.2, label: "API Gateway" },
  { id: "auth", x: 0.35, y: 0.3, label: "Auth" },
  { id: "ml", x: 0.55, y: 0.25, label: "ML Service" },
  { id: "db", x: 0.25, y: 0.6, label: "Database" },
  { id: "cache", x: 0.45, y: 0.65, label: "Cache" },
  { id: "queue", x: 0.65, y: 0.5, label: "Queue" },
  { id: "storage", x: 0.75, y: 0.7, label: "Storage" },
] as const;

/**
 * Architecture graph connections (edges between nodes)
 */
const ARCH_EDGES = [
  { from: "api", to: "auth" },
  { from: "api", to: "ml" },
  { from: "api", to: "db" },
  { from: "auth", to: "db" },
  { from: "ml", to: "cache" },
  { from: "ml", to: "queue" },
  { from: "db", to: "cache" },
  { from: "queue", to: "storage" },
] as const;

interface HeroProps {
  name: string;
  role: string;
  tagline: string;
  description: string;
  ctaProjects?: string;
  ctaResume?: string;
}

export default function Hero({
  name,
  role,
  tagline,
  description,
  ctaProjects = "View Projects",
  ctaResume = "View Resume",
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Architecture Graph Background */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
          <svg className="w-full h-full" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="nodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0.6" />
              </linearGradient>
              <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0.3" />
              </linearGradient>
            </defs>

            {/* Edges (connections) */}
            {ARCH_EDGES.map((edge, idx) => {
              const fromNode = ARCH_NODES.find((n) => n.id === edge.from);
              const toNode = ARCH_NODES.find((n) => n.id === edge.to);
              if (!fromNode || !toNode) return null;

              const x1 = fromNode.x * 1000;
              const y1 = fromNode.y * 800;
              const x2 = toNode.x * 1000;
              const y2 = toNode.y * 800;

              return (
                <motion.line
                  key={`${edge.from}-${edge.to}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="url(#edgeGrad)"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.4 }}
                  transition={{
                    duration: 1.5,
                    delay: idx * 0.1,
                    ease: "easeOut",
                  }}
                />
              );
            })}

            {/* Nodes */}
            {ARCH_NODES.map((node, idx) => {
              const x = node.x * 1000;
              const y = node.y * 800;

              return (
                <g key={node.id}>
                  <motion.circle
                    cx={x}
                    cy={y}
                    r="12"
                    fill="url(#nodeGrad)"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.5 + idx * 0.1,
                      type: "spring",
                      stiffness: 200,
                    }}
                  />
                  <motion.circle
                    cx={x}
                    cy={y}
                    r="8"
                    fill="#22d3ee"
                    initial={{ scale: 0 }}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                      duration: 2,
                      delay: 1 + idx * 0.1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.text
                    x={x}
                    y={y - 20}
                    textAnchor="middle"
                    fill="rgba(148, 163, 184, 0.5)"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 + idx * 0.1 }}
                  >
                    {node.label}
                  </motion.text>
                </g>
              );
            })}
          </svg>
        </div>


      {/* Main Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
          {/* Left Column - Name, Role, Tagline */}
          <motion.div
            className="space-y-6"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-2"
            >
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-none text-[color:var(--foreground)]">
                <span className="gradient-text">{name.split(" ")[0]}</span> {name.split(" ")[1]}
              </h1>
            </motion.div>

            <motion.span
              initial={{ opacity: 1, x: 0 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-xs text-cyan-300"
            >
              {role}
            </motion.span>

            <motion.h2
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-display text-3xl md:text-4xl font-semibold leading-tight text-[color:var(--foreground)]"
            >
              {tagline.split("systems")[0]}
              <span className="gradient-text">systems</span>
              {tagline.split("systems")[1]}
              <span className="mt-3 block text-lg font-mono text-cyan-300">
                <AnimatedText
                  words={[
                    "Artificial Intelligence/Machine Learning",
                    "Cloud & DevOps",
                    "Full-Stack Engineering",
                    "Platform Reliability",
                  ]}
                />
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-xl text-sm text-[color:var(--muted)] md:text-base"
            >
              {description}
            </motion.p>

            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="#projects"
                className="rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-300 hover:scale-105"
              >
                {ctaProjects}
              </Link>
              <Link
                href="/resume"
                className="rounded-xl border border-[color:var(--border)] px-6 py-3 text-sm text-[color:var(--muted-strong)] transition hover:border-cyan-300/60 hover:scale-105"
              >
                {ctaResume}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap gap-6 text-xs text-[color:var(--muted)]"
            >
              <a
                href="https://www.linkedin.com/in/himanshu-shimpi02/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[color:var(--foreground)] transition hover:scale-110 inline-block"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/hrshimpi"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[color:var(--foreground)] transition hover:scale-110 inline-block"
              >
                GitHub
              </a>
              <a
                href="mailto:himanshu.shimpi.02@gmail.com"
                className="hover:text-[color:var(--foreground)] transition hover:scale-110 inline-block"
              >
                Email
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid gap-4 md:grid-cols-3"
            >
              {[
                { value: "2+ yrs", label: "Industry Experience" },
                { value: "40%", label: "Release Time Reduction" },
                { value: "20%", label: "Cloud Cost Optimization" },
              ].map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  className="card px-4 py-3 relative overflow-hidden group"
                  initial={{ opacity: 1, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="text-lg font-semibold text-[color:var(--foreground)]">{metric.value}</div>
                    <div className="text-xs text-[color:var(--muted)]">{metric.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Enhanced Content Showcase */}
          <motion.div
            className="space-y-5 flex flex-col h-full"
            initial={{ opacity: 1, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Tech Stack Card */}
            <motion.div
              className="card p-6 relative overflow-hidden group"
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-400/10 to-purple-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center border border-cyan-400/20">
                    <span className="text-lg">⚡</span>
                  </div>
                  <h3 className="text-base font-semibold text-[color:var(--foreground)]">Tech Stack</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {["React", "TypeScript", "Go", "Python", "GCP", "Terraform", "Kubernetes", "Docker"].map((tech, i) => (
                    <motion.span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-lg border border-cyan-400/20 bg-cyan-400/5 text-xs font-medium text-cyan-300 backdrop-blur-sm"
                      initial={{ opacity: 1, scale: 1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: i * 0.03, type: "spring", stiffness: 200 }}
                      whileHover={{ 
                        scale: 1.08, 
                        borderColor: "rgba(34, 211, 238, 0.5)", 
                        backgroundColor: "rgba(34, 211, 238, 0.15)",
                        boxShadow: "0 0 12px rgba(34, 211, 238, 0.2)"
                      }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Key Highlights with Icons */}
            <div className="flex-1 flex flex-col gap-5">
              {[
                {
                  title: "High-Impact Delivery",
                  description: "Shipped resilient platforms and automation that cut deployment time and security risk.",
                  icon: "🚀",
                  gradient: "from-cyan-400/20 via-blue-500/20 to-cyan-400/20",
                  metric: "40% faster",
                },
                {
                  title: "AI Systems Thinking",
                  description: "Built ML-driven workflows with strong data quality, monitoring, and feedback loops.",
                  icon: "🧠",
                  gradient: "from-purple-400/20 via-pink-500/20 to-purple-400/20",
                  metric: "+18% accuracy",
                },
                {
                  title: "Cloud & DevOps",
                  description: "Designed GCP architectures for scale, cost efficiency, and operational excellence.",
                  icon: "☁️",
                  gradient: "from-emerald-400/20 via-cyan-500/20 to-emerald-400/20",
                  metric: "20% cost saved",
                },
              ].map((item, index) => (
              <motion.div
                key={item.title}
                className="card p-5 relative overflow-hidden group flex-1"
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4, scale: 1.01 }}
              >
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  
                  <div className="relative z-10 flex gap-4 h-full">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center text-2xl backdrop-blur-sm border border-cyan-400/20">
                        {item.icon}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-3 mb-2.5">
                        <h4 className="text-sm font-semibold text-[color:var(--foreground)] leading-tight">
                          {item.title}
                        </h4>
                      <motion.span
                        className="text-[10px] font-mono text-cyan-400 px-2.5 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 flex-shrink-0 whitespace-nowrap"
                        initial={{ opacity: 1, scale: 1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        {item.metric}
                      </motion.span>
                      </div>
                      <p className="text-xs text-[color:var(--muted)] leading-relaxed flex-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
