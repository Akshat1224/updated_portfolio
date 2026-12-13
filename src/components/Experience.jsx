import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import Section from "./Section";
import TechIcon from "./icons/TechIcon";
import { IconChipRow } from "./icons/IconChip";

const experiences = [
  {
    company: "Infosys",
    companyKey: "Infosys",
    role: "Specialist Programmer",
    dates: "Dec 2026 – Present",
    location: "Mysore, Karnataka · Full-time",
    current: true,
    stack: [],
    responsibilities: [
      "Working as a Specialist Programmer at Infosys, contributing to software development and technology-driven solutions.",
    ],
    metrics: [
      { value: "Full-time", label: "Employment Type" },
      { value: "Present", label: "Status" },
      { value: "Dec 2026", label: "Start Date" },
      { value: "Mysore", label: "Location" },
    ],
  },
  {
    company: "Samsung Electro-Mechanics",
    companyKey: "Samsung",
    role: "Software Development Engineer Intern",
    dates: "Jun 2025 – Jun 2026",
    location: "Bengaluru, Karnataka · On-site",
    stack: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Tailwind CSS",
    ],
    responsibilities: [
      "Developed and deployed RESTful backend services with Node.js, Python FastAPI, and PostgreSQL using a microservices architecture.",
      "Analyzed and tuned SQL queries and database schemas in PostgreSQL for 10+ production modules.",
      "Built component-based UI modules using React.js, Redux Toolkit, and Tailwind CSS across dashboards used by 50+ internal stakeholders.",
      "Collaborated with cross-functional engineering teams across 5+ Agile sprints, conducting code reviews and refining technical requirements.",
      "Implemented software features spanning API design, database modeling, and deployment using OOP principles and design patterns.",
    ],
    metrics: [
      { value: "40%", label: "API latency reduction" },
      { value: "35%", label: "SQL query speedup" },
      { value: "35%", label: "UI rendering improvement" },
      { value: "8+", label: "Releases shipped on schedule" },
    ],
  },
];

export default function Experience() {
  const [expanded, setExpanded] = useState(0);

  return (
    <Section id="experience">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold theme-text mb-3">
          Experience
        </h2>
        <div className="w-12 h-1 bg-blue-500 rounded" />
      </div>

      <div className="space-y-6">
        {experiences.map((exp, index) => {
          const isOpen = expanded === index;

          return (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className={`rounded-2xl theme-surface overflow-hidden transition-colors duration-300 ${
                isOpen ? "border-blue-500/30" : ""
              }`}
            >
              <button
                onClick={() => setExpanded(isOpen ? -1 : index)}
                className="w-full text-left p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <TechIcon name={exp.companyKey} size={28} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-0.5">
                    <h3 className="text-lg font-bold theme-text">{exp.role}</h3>
                    {exp.current && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium border bg-blue-500/10 text-blue-500 border-blue-500/20">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="font-semibold text-blue-500 text-sm">
                    {exp.company}
                  </p>
                  <p className="text-xs theme-text-subtle mt-0.5">
                    {exp.dates} · {exp.location}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {exp.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg theme-surface"
                        title={tech}
                      >
                        <TechIcon name={tech} size={16} />
                      </span>
                    ))}
                    {exp.stack.length > 5 && (
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg theme-surface text-[10px] font-medium theme-text-subtle">
                        +{exp.stack.length - 5}
                      </span>
                    )}
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="theme-text-subtle shrink-0"
                >
                  <Plus className="w-6 h-6" strokeWidth={1.5} />
                </motion.div>
              </button>

              {exp.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-[var(--border)]">
                  {exp.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 border-r border-[var(--border)] last:border-r-0 bg-blue-500/5"
                  >
                    <div className="text-xl font-black text-blue-500">
                      {m.value}
                    </div>
                    <div className="text-xs theme-text-subtle mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
                </div>
              )}

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 border-t border-[var(--border)] space-y-6">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest theme-text-subtle mb-3">
                          Responsibilities
                        </h4>
                        <ul className="space-y-2">
                          {exp.responsibilities.map((point, i) => (
                            <motion.li
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.07 }}
                              className="flex items-start gap-3 text-sm theme-text-muted leading-relaxed"
                            >
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                              {point}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                      {exp.stack.length > 0 && (
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-widest theme-text-subtle mb-3">
                            Tech Stack Used
                          </h4>
                          <IconChipRow items={exp.stack} />
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
