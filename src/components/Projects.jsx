import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { Cpu, ShoppingCart, ExternalLink } from "lucide-react";
import Section from "./Section";
import MermaidDiagram from "./MermaidDiagram";
import { useIsMobile } from "../hooks/useIsMobile";
import { IconChipRow } from "./icons/IconChip";
import TechIcon from "./icons/TechIcon";

const ALL_FILTERS = ["All", "Frontend", "Backend", "AI", "Full Stack"];

const projects = [
  {
    title: "ResumeIQ",
    subtitle: "AI-Powered Resume Analyzer",
    dates: "Jan 2026 – Feb 2026",
    icon: Cpu,
    tags: ["AI", "Backend", "Full Stack"],
    stack: [
      "React.js",
      "FastAPI",
      "Groq LLM",
      "Llama 3.1",
      "Redis",
      "PyMuPDF",
      "NLP",
    ],
    metrics: [
      { label: "Parsing Accuracy", value: "90%+" },
      { label: "API Cost Reduction", value: "60%" },
    ],
    github: "https://github.com/Akshat1224/ai-resume-analyzer-fastapi-react",
    live: null,
    color: "violet",
    problem:
      "Job seekers struggle to understand why their resumes fail ATS systems, with no actionable feedback.",
    solution:
      "Built an AI pipeline that parses PDFs, runs NLP scoring, and uses Groq's Llama 3.1 to generate targeted improvement suggestions and interview questions.",
    architecture: `graph TD
    A["User Uploads PDF"] --> B["PyMuPDF Parser"]
    B --> C["NLP Pre-processing"]
    C --> D["FastAPI Backend"]
    D --> E["Redis Cache<br/>60% Hit Rate"]
    E --> F["Groq Llama 3.1"]
    F --> G["ATS Score +<br/>Improvement Suggestions"]
    D -.->|Cached Responses| E
    style A fill:#3f46e6,stroke:#60a5fa,color:#fff
    style B fill:#7c3aed,stroke:#a78bfa,color:#fff
    style C fill:#06b6d4,stroke:#22d3ee,color:#fff
    style D fill:#8b5cf6,stroke:#c4b5fd,color:#fff
    style E fill:#ec4899,stroke:#f472b6,color:#fff
    style F fill:#f59e0b,stroke:#fbbf24,color:#fff
    style G fill:#10b981,stroke:#6ee7b7,color:#fff`,
    challenges: [
      "Handling malformed or multi-column PDF layouts",
      "Reducing cold-start latency with Redis caching strategies",
      "Prompt engineering for consistent JSON output from LLM",
    ],
    lessons:
      "Caching LLM responses for near-identical inputs dramatically improves cost-efficiency without sacrificing accuracy.",
  },
  {
    title: "NexCart",
    subtitle: "Full-Stack E-Commerce Platform",
    dates: "Oct 2024 – Nov 2024",
    icon: ShoppingCart,
    tags: ["Frontend", "Backend", "Full Stack"],
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
    ],
    metrics: [
      { label: "Page Load Improvement", value: "30%" },
      { label: "Concurrent Users", value: "500+" },
    ],
    github: "https://github.com/Akshat1224/React_project_ecommerce",
    live: null,
    color: "emerald",
    problem:
      "Need for a modern, performant e-commerce app with full authentication and role-based access control.",
    solution:
      "Engineered a complete MERN stack platform with 15+ reusable components, JWT auth, RBAC, and optimized state management.",
    architecture: `graph LR
    A["React.js<br/>Frontend"] --> B["Redux Toolkit<br/>State Management"]
    B --> C["Express.js<br/>REST API"]
    C --> D["JWT Auth<br/>Middleware"]
    D --> E["MongoDB<br/>Database"]
    A -.->|dispatch| B
    C -.->|protected routes| D
    style A fill:#06b6d4,stroke:#22d3ee,color:#fff
    style B fill:#8b5cf6,stroke:#c4b5fd,color:#fff
    style C fill:#10b981,stroke:#6ee7b7,color:#fff
    style D fill:#f59e0b,stroke:#fbbf24,color:#fff
    style E fill:#3f46e6,stroke:#60a5fa,color:#fff`,
    challenges: [
      "Implementing secure, stateless JWT refresh flow",
      "Optimizing bundle size and lazy-loading product images",
      "Handling race conditions in cart state during concurrent updates",
    ],
    lessons:
      "Component decomposition and memoization early in the project prevents technical debt when scaling to complex features.",
  },
];

const colorMap = {
  violet: {
    border: "border-violet-500/30",
    text: "text-violet-400",
    bg: "bg-violet-500/10",
    badge: "bg-violet-500/10 text-violet-300 border-violet-500/20",
  },
  emerald: {
    border: "border-emerald-500/30",
    text: "text-emerald-400",
    bg: "bg-emerald-500/10",
    badge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  },
};

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);
  const isMobile = useIsMobile();
  const c = colorMap[project.color];
  const Icon = project.icon;

  const cardContent = (
    <motion.div
      layout
      className={`h-full flex flex-col rounded-2xl border theme-surface overflow-hidden transition-colors duration-300 ${expanded ? c.border : ""}`}
    >
      <div className={`p-6 border-b border-[var(--border)] ${c.bg}`}>
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center`}>
            <Icon className={`w-7 h-7 ${c.text}`} strokeWidth={1.75} />
          </div>
          <div className="flex gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2 rounded-lg theme-surface theme-text-muted hover:text-blue-500 transition-colors cursor-pointer"
              aria-label="GitHub"
            >
              <TechIcon name="GitHub" size={18} />
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 rounded-lg theme-surface theme-text-muted hover:text-blue-500 transition-colors cursor-pointer"
                aria-label="Live Demo"
              >
                <ExternalLink className="w-[18px] h-[18px]" strokeWidth={1.75} />
              </a>
            )}
          </div>
        </div>
        <h3 className="text-xl font-bold theme-text">{project.title}</h3>
        <p className={`text-sm font-medium ${c.text} mb-1`}>
          {project.subtitle}
        </p>
        <p className="text-xs theme-text-subtle">{project.dates}</p>
      </div>

      <div className="grid grid-cols-2 border-b border-[var(--border)]">
        {project.metrics.map((m) => (
          <div
            key={m.label}
            className="p-4 border-r border-[var(--border)] last:border-r-0"
          >
            <div className={`text-xl font-bold ${c.text}`}>{m.value}</div>
            <div className="text-xs theme-text-subtle mt-0.5">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="p-4">
        <IconChipRow items={project.stack} />
      </div>

      {/* Expand button */}
      <div className="px-4 pb-4 mt-auto">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setExpanded(!expanded)}
          className={`w-full py-2 px-4 rounded-lg text-sm font-medium border transition-all duration-200 cursor-pointer ${
            expanded
              ? `${c.bg} ${c.border} ${c.text}`
              : "theme-surface theme-text-muted hover:border-blue-500/30 hover:text-blue-500"
          }`}
        >
          {expanded ? "Hide Details ↑" : "View Architecture & Details ↓"}
        </motion.button>
      </div>

      {/* Expanded Panel */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden border-t border-[var(--border)]"
          >
            <div className="p-6 space-y-5">
              {/* Problem / Solution */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest theme-text-subtle mb-2">
                    Problem
                  </div>
                  <p className="text-sm theme-text-muted leading-relaxed">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest theme-text-subtle mb-2">
                    Solution
                  </div>
                  <p className="text-sm theme-text-muted leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Architecture */}
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
                  Architecture
                </div>
                <div
                  className={`rounded-lg border ${c.border} p-4 bg-[var(--bg)] overflow-x-auto`}
                >
                  <MermaidDiagram
                    diagram={project.architecture}
                    className="min-h-50"
                  />
                </div>
              </div>

              {/* Challenges */}
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                  Challenges
                </div>
                <ul className="space-y-1.5">
                  {project.challenges.map((ch) => (
                    <li
                      key={ch}
                      className="flex items-start gap-2 text-sm theme-text-muted"
                    >
                      <span
                        className={`mt-1.5 w-1 h-1 rounded-full ${c.text.replace("text-", "bg-")}`}
                      />
                      {ch}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Lessons */}
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                  Key Takeaway
                </div>
                <p className="text-sm theme-text-muted leading-relaxed italic border-l-2 border-[var(--border)] pl-3">
                  {project.lessons}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  return (
    <motion.div layout className="flex flex-col">
      {isMobile ? (
        cardContent
      ) : (
        <Tilt
          tiltMaxAngleX={6}
          tiltMaxAngleY={6}
          glareEnable={true}
          glareMaxOpacity={0.05}
          glareColor="#ffffff"
          glarePosition="all"
          glareBorderRadius="16px"
          transitionSpeed={1000}
          className="h-full"
        >
          {cardContent}
        </Tilt>
      )}
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = projects.filter(
    (p) => activeFilter === "All" || p.tags.includes(activeFilter),
  );

  return (
    <Section id="projects">
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold theme-text mb-3">
          Featured Projects
        </h2>
        <div className="w-12 h-1 bg-blue-500 rounded mb-4" />
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {ALL_FILTERS.map((f) => (
          <motion.button
            key={f}
            onClick={() => setActiveFilter(f)}
            whileTap={{ scale: 0.96 }}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer ${
              activeFilter === f
                ? "bg-blue-500/10 border-blue-500/30 text-blue-500"
                : "theme-surface theme-text-muted hover:text-blue-500 hover:border-blue-500/30"
            }`}
          >
            {f}
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="grid lg:grid-cols-2 gap-6"
        >
          {filtered.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}
