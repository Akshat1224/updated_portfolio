import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiTailwindcss,
  SiRedux,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiKubernetes,
  SiGit,
  SiGithub,
  SiHtml5,
  SiNpm,
  SiVite,
} from "react-icons/si";
import { Brain, Network, Shield, FileText, Sparkles, Palette, Coffee, Database, Box, Cpu, Globe, Zap, Layout, Terminal as TerminalIcon, Server, Code, Trophy, Award, Monitor, Hexagon, Building2 } from "lucide-react";

/** Normalize tech name to lookup key */
export function normalizeTechKey(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/react\.js|reactjs/gi, "react")
    .replace(/node\.js|nodejs/gi, "nodejs")
    .replace(/express\.js|expressjs/gi, "express")
    .replace(/tailwind\s*css|tailwindcss/gi, "tailwindcss")
    .replace(/redux\s*toolkit|reduxtoolkit/gi, "redux")
    .replace(/postgresql|postgres/gi, "postgresql")
    .replace(/llms?|llama[\s.]*[\d.]*|agentic\s*ai/gi, "llm")
    .replace(/groq\s*llm|groq/gi, "groq")
    .replace(/c\+\+|cplusplus|cpp/gi, "cplusplus")
    .replace(/html5|^html$/gi, "html")
    .replace(/css3|^css$/gi, "css")
    .replace(/vs\s*code|vscode/gi, "vscode")
    .replace(/terminal|bash/gi, "bash")
    .replace(/chrome\s*devtools/gi, "chrome")
    .replace(/mongodb\s*compass/gi, "mongodb")
    .replace(/redis\s*cli/gi, "redis")
    .replace(/npm\s*\/\s*yarn|npmyarn/gi, "npm")
    .replace(/framer\s*motion/gi, "framer")
    .replace(/py\s*mupdf|pymupdf/gi, "python")
    .replace(/jwt/gi, "jwt")
    .replace(/nlp/gi, "nlp")
    .replace(/\.js$/i, "")
    .replace(/\./g, "")
    .replace(/\s+/g, "");
}

/**
 * Brand icon registry — tree-shakeable react-icons / lucide fallbacks.
 * color: default Tailwind text class for brand tint
 */
export const TECH_ICON_MAP = {
  react: { icon: SiReact, color: "text-[#61DAFB]", label: "React" },
  nodejs: { icon: SiNodedotjs, color: "text-[#339933]", label: "Node.js" },
  express: { icon: SiExpress, color: "text-[#000000] dark:text-[#ffffff]", label: "Express" },
  fastapi: { icon: Server, color: "text-[#009688]", label: "FastAPI" },
  typescript: { icon: SiTypescript, color: "text-[#3178C6]", label: "TypeScript" },
  javascript: { icon: SiJavascript, color: "text-[#F7DF1E]", label: "JavaScript" },
  python: { icon: SiPython, color: "text-[#3776AB]", label: "Python" },
  cplusplus: { icon: Code, color: "text-[#00599C]", label: "C++" },
  java: { icon: Coffee, color: "text-[#007396]", label: "Java" },
  tailwindcss: { icon: SiTailwindcss, color: "text-[#06B6D4]", label: "Tailwind CSS" },
  redux: { icon: SiRedux, color: "text-[#764ABC]", label: "Redux" },
  mongodb: { icon: SiMongodb, color: "text-[#47A248]", label: "MongoDB" },
  postgresql: { icon: SiPostgresql, color: "text-[#4169E1]", label: "PostgreSQL" },
  redis: { icon: SiRedis, color: "text-[#DC382D]", label: "Redis" },
  docker: { icon: SiDocker, color: "text-[#2496ED]", label: "Docker" },
  kubernetes: { icon: SiKubernetes, color: "text-[#326CE5]", label: "Kubernetes" },
  git: { icon: SiGit, color: "text-[#F05032]", label: "Git" },
  github: { icon: SiGithub, color: "text-[var(--text)]", label: "GitHub" },
  graphql: { icon: Hexagon, color: "text-[#E10098]", label: "GraphQL" },
  grpc: { icon: Network, color: "text-blue-500", label: "gRPC" },
  llm: { icon: Brain, color: "text-violet-500", label: "LLMs" },
  openai: { icon: Sparkles, color: "text-[var(--text)]", label: "OpenAI" },
  groq: { icon: Zap, color: "text-orange-500", label: "Groq" },
  html: { icon: SiHtml5, color: "text-[#E34F26]", label: "HTML" },
  css: { icon: Palette, color: "text-[#1572B6]", label: "CSS" },
  mysql: { icon: Database, color: "text-[#4479A1]", label: "MySQL" },
  npm: { icon: SiNpm, color: "text-[#CB3837]", label: "npm" },
  vite: { icon: SiVite, color: "text-[#646CFF]", label: "Vite" },
  postman: { icon: Box, color: "text-[#FF6C37]", label: "Postman" },
  framer: { icon: Layout, color: "text-[var(--text)]", label: "Framer Motion" },
  jwt: { icon: Shield, color: "text-amber-500", label: "JWT" },
  nlp: { icon: FileText, color: "text-cyan-500", label: "NLP" },
  vscode: { icon: Monitor, color: "text-[#007ACC]", label: "VS Code" },
  bash: { icon: TerminalIcon, color: "text-[var(--text)]", label: "Terminal" },
  chrome: { icon: Globe, color: "text-[#4285F4]", label: "Chrome DevTools" },
  figma: { icon: Layout, color: "text-[#F24E1E]", label: "Figma" },
  samsung: { icon: Cpu, color: "text-[#1428A0]", label: "Samsung" },
  infosys: { icon: Building2, color: "text-blue-600", label: "Infosys" },
  leetcode: { icon: Trophy, color: "text-[#FFA116]", label: "LeetCode" },
  geeksforgeeks: { icon: Award, color: "text-[#2F8D46]", label: "GeeksforGeeks" },
  hackerrank: { icon: Code, color: "text-[#2EC866]", label: "HackerRank" },
};

export const SKILLS_LIST = [
  "React",
  "Node.js",
  "Express",
  "FastAPI",
  "TypeScript",
  "JavaScript",
  "Java",
  "Python",
  "C++",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Redux",
  "MongoDB",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Kubernetes",
  "Git",
  "GitHub",
  "GraphQL",
  "gRPC",
  "LLMs",
  "OpenAI",
  "Groq",
  "MySQL",
  "Vite",
  "npm",
];

export function resolveTechIcon(name) {
  const key = normalizeTechKey(name);
  return TECH_ICON_MAP[key] ?? null;
}

export function getTechLabel(name) {
  return resolveTechIcon(name)?.label ?? name;
}
