import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Section from "./Section";

const TERMINAL_LINES = [
  { text: "> Initializing connection...", delay: 0 },
  { text: "> Hello, recruiter!", delay: 600 },
  { text: "> Let's build something amazing together.", delay: 1200 },
  { text: "> Akshat Kushwaha — Available for opportunities.", delay: 1900 },
  { text: "> Reach out anytime ↓", delay: 2600 },
];

function Terminal() {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    TERMINAL_LINES.forEach(({ text, delay }) => {
      setTimeout(() => {
        setLines((prev) => [...prev, text]);
      }, delay);
    });
  }, []);

  return (
    <div className="rounded-xl theme-surface overflow-hidden font-mono text-sm max-w-lg mx-auto">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border)]">
        <span className="w-3 h-3 rounded-full bg-red-500/80" />
        <span className="w-3 h-3 rounded-full bg-amber-500/80" />
        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
        <span className="ml-2 text-xs theme-text-subtle">
          akshat@portfolio ~ contact
        </span>
      </div>
      <div className="p-5 space-y-2 min-h-35 text-left">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className={
              i === 0
                ? "theme-text-subtle"
                : i % 2 === 0
                  ? "text-blue-500"
                  : "text-emerald-500"
            }
          >
            {line}
          </motion.div>
        ))}
        {lines.length < TERMINAL_LINES.length && (
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.7, repeat: Infinity }}
            className="inline-block w-2 h-4 bg-blue-500 align-middle"
          />
        )}
      </div>
    </div>
  );
}

const socialLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "akshatkushwaha7oct2003@gmail.com",
    href: "mailto:akshatkushwaha7oct2003@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8009946135",
    href: "tel:+918009946135",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "Akshat1224",
    href: "https://github.com/Akshat1224",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "akshat-kushwaha",
    href: "https://linkedin.com/in/akshat-kushwaha",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bengaluru, India",
    href: "https://maps.google.com/?q=Bengaluru,India",
  },
];

export default function Contact() {
  return (
    <Section id="contact">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold theme-text mb-3">
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-blue-500 rounded mx-auto mb-4" />
          <p className="theme-text-muted max-w-xl mx-auto">
            I&apos;m actively looking for new opportunities. Open to full-time
            roles, internships, and collaboration.
          </p>
        </div>

        <div className="space-y-8">
          <Terminal />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 rounded-xl theme-surface hover:border-blue-500/30 hover:shadow-[0_8px_24px_var(--glow)] transition-all group text-left cursor-pointer"
                  aria-label={`${link.label}: ${link.value}`}
                >
                  <div className="text-blue-500 mb-2 group-hover:scale-110 transition-transform inline-block">
                    <Icon className="w-4.5 h-4.5" strokeWidth={1.75} />
                  </div>
                  <div className="text-xs theme-text-subtle">{link.label}</div>
                  <div className="text-sm theme-text font-medium truncate">
                    {link.value}
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
