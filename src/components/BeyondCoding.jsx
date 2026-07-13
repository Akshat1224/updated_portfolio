import { motion } from "framer-motion";
import {
  Coffee,
  Moon,
  Monitor,
  Music,
  BookOpen,
  Zap,
} from "lucide-react";
import Section from "./Section";

const items = [
  {
    icon: Coffee,
    label: "Coffee Consumed",
    value: "1,247 cups",
    desc: "and counting...",
  },
  {
    icon: Moon,
    label: "Night Sessions",
    value: "2AM+",
    desc: "when the bugs are quieter",
  },
  {
    icon: Monitor,
    label: "Favourite IDE",
    value: "VS Code",
    desc: "dark theme, obviously",
  },
  {
    icon: Music,
    label: "Coding Playlist",
    value: "Lo-fi Hip Hop",
    desc: "beats to code/debug to",
  },
  {
    icon: BookOpen,
    label: "Currently Reading",
    value: "Designing Data-Intensive Apps",
    desc: "Martin Kleppmann",
  },
  {
    icon: Zap,
    label: "Streak Kept",
    value: "100+ Days",
    desc: "problem solving streak",
  },
];

export default function BeyondCoding() {
  return (
    <Section id="beyond">
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold theme-text mb-3">
          Beyond Coding
        </h2>
        <div className="w-12 h-1 bg-blue-500 rounded mb-4" />
        <p className="theme-text-muted max-w-xl">The human behind the commits.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ scale: 1.03 }}
              className="p-5 rounded-xl theme-surface hover:border-blue-500/20 transition-colors cursor-default"
            >
              <Icon className="w-6 h-6 text-blue-500 mb-3" strokeWidth={1.75} />
              <div className="text-xs theme-text-subtle uppercase tracking-wider mb-1">
                {item.label}
              </div>
              <div className="font-bold theme-text text-sm">{item.value}</div>
              <div className="text-xs theme-text-subtle italic mt-1">
                {item.desc}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
