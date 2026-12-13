import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import Section from "./Section";
import { IconChipRow } from "./icons/IconChip";

const infosysJourney = {
  year: "Dec 2026 – Present",
  title: "Specialist Programmer",
  org: "Infosys",
  location: "Mysore, Karnataka",
  detail: "Contributing to software development and technology-driven solutions",
  tags: ["Full-time"],
  metrics: ["Currently working", "Software development"],
};

const samsungJourney = {
  year: "Jun 2025 – Jun 2026",
  title: "SDE Intern",
  org: "Samsung Electro-Mechanics",
  location: "Bengaluru, India",
  detail: "Building microservices, UI dashboards, and scalable APIs",
  tags: ["React.js", "Node.js", "FastAPI", "PostgreSQL", "Redis"],
  metrics: [
    "40% API latency reduction",
    "35% query speedup",
    "35% UI perf gain",
  ],
};

function TimelineItem({ item }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="relative pl-12 pb-0 group"
    >
      <div className="absolute left-4 top-0 bottom-0 w-px bg-(--border)" />
      <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
        <Briefcase className="w-4 h-4 text-blue-500" strokeWidth={1.75} />
      </div>

      <div
        className="p-5 rounded-xl theme-surface cursor-pointer transition-all duration-300 hover:border-blue-500/30"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-500 mb-1">
              {item.year}
            </div>
            <h3 className="text-base font-bold theme-text">{item.title}</h3>
            <p className="text-sm theme-text-muted">{item.org}</p>
            <p className="text-sm theme-text-subtle mt-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
              {item.location}
            </p>
            <p className="text-sm theme-text-subtle mt-1">{item.detail}</p>
          </div>
          <motion.div
            animate={{ rotate: expanded ? 45 : 0 }}
            transition={{ duration: 0.2 }}
            className="theme-text-subtle text-xl mt-1 shrink-0"
          >
            +
          </motion.div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-3">
                <IconChipRow items={item.tags} size="sm" className="gap-2" />
                <div className="space-y-1.5">
                  {item.metrics.map((m) => (
                    <div
                      key={m}
                      className="flex items-center gap-2 text-sm theme-text-muted"
                    >
                      <span className="w-1 h-1 rounded-full bg-blue-500" />
                      {m}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <Section id="about">
      <div className="grid md:grid-cols-5 gap-12">
        <div className="md:col-span-2 space-y-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold theme-text mb-3">
              About Me
            </h2>
            <div className="w-12 h-1 bg-blue-500 rounded mb-6" />
          </div>
          <p className="theme-text-muted leading-relaxed">
            B.Tech in Computer Science &amp; Engineering from{" "}
            <span className="theme-text font-medium">
              Lovely Professional University
            </span>{" "}
            (CGPA 8.70), currently working as a{" "}
            <span className="theme-text font-medium">
              Specialist Programmer at Infosys
            </span>
            , contributing to software development and technology-driven
            solutions.
          </p>
          <p className="theme-text-muted leading-relaxed">
            Passionate about software engineering, problem-solving, full-stack
            and backend development, and emerging AI technologies including{" "}
            <span className="text-blue-500 font-medium">Agentic AI</span> and
            LLM integration. Strong foundation in modern web technologies and
            programming languages — solved 570+ problems on LeetCode and love
            tackling hard engineering challenges.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            {[
              { label: "Location", value: "Mysore, Karnataka" },
              { label: "Email", value: "akshatkushwaha7oct2003@gmail.com" },
              { label: "Status", value: "Specialist Programmer @ Infosys" },
              { label: "Interests", value: "AI, Systems, OSS" },
            ].map(({ label, value }) => (
              <div key={label}>
                <div className="text-xs theme-text-subtle uppercase tracking-wider mb-0.5">
                  {label}
                </div>
                <div className="text-sm theme-text-muted">{value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-semibold theme-text-subtle mb-6 uppercase tracking-widest">
            My Journey
          </h3>
          <TimelineItem item={infosysJourney} />
          <TimelineItem item={samsungJourney} />
        </div>
      </div>
    </Section>
  );
}
