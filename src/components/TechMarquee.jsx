import { SKILLS_LIST } from "../data/techIcons";
import TechIcon from "./icons/TechIcon";

export default function TechMarquee() {
  const doubled = [...SKILLS_LIST, ...SKILLS_LIST];

  return (
    <div className="py-8 overflow-hidden border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="marquee-track">
        {doubled.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="mx-5 inline-flex items-center gap-2 text-sm font-medium theme-text-subtle hover:theme-text transition-colors whitespace-nowrap"
          >
            <TechIcon name={tech} size="sm" />
            <span>{tech}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
