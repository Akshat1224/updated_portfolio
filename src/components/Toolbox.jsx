import Section from "./Section";
import IconBadge from "./icons/IconBadge";

const toolboxItems = [
  "VS Code",
  "Terminal",
  "Docker",
  "Git",
  "Postman",
  "Chrome DevTools",
  "Figma",
  "GitHub",
  "npm",
  "Redis",
  "MongoDB",
];

export default function Toolbox() {
  return (
    <Section id="toolbox">
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold theme-text mb-3">
          My Engineering Toolbox
        </h2>
        <div className="w-12 h-1 bg-blue-500 rounded mb-4" />
        <p className="theme-text-muted max-w-2xl">
          Development tools and platforms I use daily to ship high-quality
          software.
        </p>
      </div>

      <div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
        role="list"
        aria-label="Engineering toolbox"
      >
        {toolboxItems.map((tool, i) => (
          <IconBadge key={tool} name={tool} index={i} iconSize="md" />
        ))}
      </div>
    </Section>
  );
}
