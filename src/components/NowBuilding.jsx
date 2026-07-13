import { motion } from "framer-motion";
import {
  Cpu,
  Database,
  Rocket,
  Cog,
  Building2,
  ArrowRight,
} from "lucide-react";
import Section from "./Section";
import TechIcon from "./icons/TechIcon";

const focusItems = [
  {
    icon: Cpu,
    tech: "LLMs",
    title: "Agentic AI",
    desc: "Building autonomous agents that plan, reason, and execute multi-step tasks",
    status: "Active",
  },
  {
    icon: Database,
    tech: "PostgreSQL",
    title: "RAG Systems",
    desc: "Retrieval-augmented generation pipelines with vector databases",
    status: "Active",
  },
  {
    icon: Rocket,
    tech: "FastAPI",
    title: "FastAPI",
    desc: "Production-grade async Python APIs with HTMX frontends",
    status: "Active",
  },
  {
    icon: Cog,
    tech: "Kubernetes",
    title: "Kubernetes",
    desc: "Container orchestration, autoscaling, and service mesh",
    status: "Learning",
  },
  {
    icon: Building2,
    title: "System Design",
    desc: "Distributed systems, CAP theorem, and scalable architectures",
    status: "Learning",
  },
];

const statusColors = {
  Active: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    text: "text-emerald-500",
    dot: "bg-emerald-500",
  },
  Learning: {
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    text: "text-amber-500",
    dot: "bg-amber-500",
  },
};

export default function NowBuilding() {
  return (
    <Section id="now">
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold theme-text mb-3">
          Current Focus
        </h2>
        <div className="w-12 h-1 bg-blue-500 rounded mb-4" />
        <p className="theme-text-muted max-w-xl">
          What I&apos;m actively building, learning, and obsessing over right now.
        </p>
      </div>

      <div className="space-y-4">
        {focusItems.map((item, i) => {
          const sc = statusColors[item.status];
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ x: 6 }}
              className="flex items-start gap-5 p-5 rounded-xl theme-surface hover:border-blue-500/20 transition-colors group cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--surface-hover)] flex items-center justify-center shrink-0">
                {item.tech ? (
                  <TechIcon name={item.tech} size={20} />
                ) : (
                  <Icon className="w-5 h-5 text-blue-500" strokeWidth={1.75} />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h3 className="font-bold theme-text">{item.title}</h3>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${sc.bg} ${sc.border} ${sc.text}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${sc.dot} ${item.status === "Active" ? "animate-pulse" : ""}`}
                    />
                    {item.status}
                  </span>
                </div>
                <p className="text-sm theme-text-muted">{item.desc}</p>
              </div>
              <ArrowRight className="w-5 h-5 theme-text-subtle group-hover:text-blue-500 transition-colors self-center shrink-0" strokeWidth={1.75} />
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
