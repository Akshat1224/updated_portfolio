import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Trophy,
  TrendingUp,
  GraduationCap,
  Star,
  ExternalLink,
} from "lucide-react";
import CountUpPkg from "react-countup";
import { useInView } from "react-intersection-observer";
import Section from "./Section";
import TechIcon from "./icons/TechIcon";

const CountUp = CountUpPkg.default ?? CountUpPkg;

const stats = [
  {
    value: 576,
    suffix: "+",
    label: "LeetCode Problems",
    subLabel: "320 Medium · 194 Easy · 62 Hard",
    color: "orange",
    icon: Code2,
    category: "Coding",
  },
  {
    value: 174,
    suffix: "+",
    label: "GFG Problems",
    subLabel: "Institute Rank: 3784 · Coding Score: 567",
    color: "green",
    icon: Code2,
    category: "Coding",
  },
  {
    value: 824,
    prefix: "AIR",
    suffix: "",
    label: "Code Combat 3.0",
    subLabel: "Coding Ninjas · National Rank",
    color: "blue",
    icon: Trophy,
    category: "Awards",
  },
  {
    value: 96.86,
    suffix: "%",
    label: "Naukri Assessment",
    subLabel: "Young Turks Campus Hiring",
    color: "purple",
    icon: TrendingUp,
    category: "Performance",
    decimals: 2,
  },
];

const profiles = [
  {
    name: "LeetCode",
    stats: ["576+ Problems", "320 Medium", "62 Hard"],
    color: "orange",
    link: "https://leetcode.com/u/akshatkushwaha7oct2003/",
    rating: "1,540",
    techKey: "LeetCode",
  },
  {
    name: "GeeksforGeeks",
    stats: ["174+ Problems", "Coding Score 567", "Institute Rank 3784"],
    color: "green",
    link: "https://www.geeksforgeeks.org/profile/akshatkushwa6ul6?tab=overview",
    rating: "4 Star",
    techKey: "GeeksforGeeks",
  },
  {
    name: "HackerRank",
    stats: ["4-Star Java", "3-Star Python", "3-Star C"],
    color: "emerald",
    link: "https://www.hackerrank.com/Akshat1224",
    rating: "4 Star Java",
    techKey: "HackerRank",
  },
];

const colorMap = {
  orange: {
    text: "text-orange-500",
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
  },
  green: {
    text: "text-green-500",
    bg: "bg-green-500/10",
    border: "border-green-500/30",
  },
  blue: {
    text: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
  },
  purple: {
    text: "text-purple-500",
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
  },
  emerald: {
    text: "text-emerald-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
  },
};

function StatCard({ stat, index }) {
  const [hovered, setHovered] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const c = colorMap[stat.color];
  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.02 }}
      className={`relative p-6 rounded-2xl theme-surface transition-all duration-300 cursor-default ${
        hovered ? `${c.border} ${c.bg} shadow-[0_8px_24px_var(--glow)]` : ""
      }`}
      aria-label={`${stat.label}: ${stat.value}${stat.suffix ?? ""}`}
    >
      <div className="flex items-center justify-between mb-3">
        <Icon className={`w-6 h-6 ${c.text}`} strokeWidth={1.75} aria-hidden />
        <span
          className={`text-[10px] font-semibold uppercase tracking-wider ${c.text}`}
        >
          {stat.category}
        </span>
      </div>
      <div className={`text-4xl font-black mb-1 ${c.text}`}>
        {stat.prefix && <span className="text-2xl mr-1">{stat.prefix} </span>}
        {inView ? (
          <CountUp
            start={0}
            end={stat.value}
            duration={2}
            decimals={stat.decimals ?? 0}
            separator=","
            suffix={stat.suffix}
          />
        ) : (
          "0"
        )}
      </div>
      <div className="font-semibold theme-text text-sm mb-1">{stat.label}</div>
      <AnimatePresence>
        {hovered && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="text-xs theme-text-muted"
          >
            {stat.subLabel}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ProfileCard({ profile, index }) {
  const [hovered, setHovered] = useState(false);
  const c = colorMap[profile.color];

  return (
    <motion.a
      href={profile.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.02 }}
      className={`block p-5 rounded-xl theme-surface transition-all duration-300 cursor-pointer ${
        hovered ? `${c.border} ${c.bg} shadow-[0_8px_24px_var(--glow)]` : ""
      }`}
      aria-label={`${profile.name} profile`}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 flex items-center justify-center shrink-0 rounded-lg bg-[var(--surface-hover)]">
          <TechIcon name={profile.techKey} size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-bold theme-text text-sm">{profile.name}</div>
          <div className={`text-xs flex items-center gap-1 ${c.text}`}>
            <Star
              className="w-3 h-3 fill-current"
              strokeWidth={1.75}
              aria-hidden
            />
            {profile.rating}
          </div>
        </div>
        <AnimatePresence>
          {hovered && (
            <motion.span
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -5 }}
              className={`text-xs font-medium ${c.text} flex items-center gap-1 shrink-0`}
            >
              Visit <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <div className="space-y-1">
        {profile.stats.map((s) => (
          <div
            key={s}
            className="text-xs theme-text-muted flex items-center gap-1.5"
          >
            <span
              className={`w-1 h-1 rounded-full ${c.text.replace("text-", "bg-")}`}
            />
            {s}
          </div>
        ))}
      </div>
    </motion.a>
  );
}

export default function Achievements() {
  return (
    <Section id="achievements">
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold theme-text mb-3">
          Achievements
        </h2>
        <div className="w-12 h-1 bg-blue-500 rounded" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} stat={stat} index={i} />
        ))}
      </div>

      <div className="mb-10">
        <h3 className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest theme-text-subtle mb-4">
          <GraduationCap className="w-4 h-4 text-blue-500" strokeWidth={1.75} />
          Certifications
        </h3>
        <div className="flex flex-wrap gap-3">
          {[
            "Generative AI with LLMs — Coursera",
            "Prompt Engineering for ChatGPT — Coursera",
            "DSA — Programming Pathshala",
            "Node.js — Coursera",
          ].map((cert) => (
            <span
              key={cert}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full theme-surface text-sm theme-text-muted hover:border-blue-500/25 transition-colors"
            >
              <GraduationCap
                className="w-4 h-4 text-blue-500 shrink-0"
                strokeWidth={1.75}
              />
              {cert}
            </span>
          ))}
        </div>
      </div>

      <h3 className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest theme-text-subtle mb-4">
        <Code2 className="w-4 h-4 text-blue-500" strokeWidth={1.75} />
        Coding Profiles
      </h3>
      <div className="grid md:grid-cols-3 gap-3">
        {profiles.map((p, i) => (
          <ProfileCard key={p.name} profile={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
