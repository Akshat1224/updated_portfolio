import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import MagneticButton from "./MagneticButton";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] py-10 px-6 pb-24 lg:pb-10">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex items-center gap-3"
        >
          <span className="text-lg font-bold theme-text">
            Akshat<span className="text-blue-500">.</span>
          </span>
          <span className="theme-text-subtle text-sm">© {year}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-4 theme-text-muted"
        >
          <motion.a
            href="https://github.com/Akshat1224"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3 }}
            className="transition-colors hover:text-blue-500 cursor-pointer"
            aria-label="GitHub"
          >
            <FaGithub className="w-5 h-5" />
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/akshat-kushwaha"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3 }}
            className="transition-colors hover:text-blue-500 cursor-pointer"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="w-5 h-5" />
          </motion.a>
        </motion.div>

        <MagneticButton>
          <Link
            to="hero"
            smooth
            duration={800}
            className="flex items-center gap-2 px-4 py-2 rounded-full theme-surface theme-text-muted hover:border-blue-500/40 hover:text-blue-500 text-sm font-medium transition-all cursor-pointer"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.75} />
          </Link>
        </MagneticButton>
      </div>

      <div className="text-center mt-6 text-xs theme-text-subtle">
        Designed & built with React, Tailwind CSS & Motion
      </div>
    </footer>
  );
}
