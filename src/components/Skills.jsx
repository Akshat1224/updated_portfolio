import Section from "./Section";
import IconBadge from "./icons/IconBadge";
import { SKILLS_LIST } from "../data/techIcons";

export default function Skills() {
  return (
    <Section id="skills">
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold theme-text mb-3">
          Technical Skills
        </h2>
        <div className="w-12 h-1 bg-blue-500 rounded mb-4" />
        <p className="theme-text-muted max-w-2xl">
          Technologies and tools I work with daily.
        </p>
      </div>

      <div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3"
        role="list"
        aria-label="Technical skills"
      >
        {SKILLS_LIST.map((skill, i) => (
          <IconBadge key={skill} name={skill} index={i} />
        ))}
      </div>
    </Section>
  );
}
