import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-scroll";
import {
  Home,
  User,
  Code,
  Briefcase,
  Award,
  Mail,
  Download,
  Sun,
  Moon,
  Menu,
  X,
  FolderKanban,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { name: "Home", to: "hero", icon: Home },
  { name: "About", to: "about", icon: User },
  { name: "Skills", to: "skills", icon: Code },
  { name: "Experience", to: "experience", icon: Briefcase },
  { name: "Projects", to: "projects", icon: FolderKanban },
  { name: "Achievements", to: "achievements", icon: Award },
  { name: "Contact", to: "contact", icon: Mail },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const { theme, toggleTheme } = useTheme();
  const lastScrollY = useRef(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setHidden(currentScrollY > lastScrollY.current && currentScrollY > 120);
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((link) => document.getElementById(link.to));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => sections.forEach((s) => s && observer.unobserve(s));
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: 0, opacity: 1 }}
        animate={{ y: hidden ? -120 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed top-5 left-0 right-0 z-50 px-4 pointer-events-none"
      >
        <nav className="max-w-4xl mx-auto pointer-events-auto" aria-label="Main">
          <div className="glass rounded-2xl px-3 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
            <div className="flex items-center justify-between gap-3">
              <Link
                to="hero"
                smooth
                duration={800}
                className="flex items-center gap-2 pl-2 cursor-pointer shrink-0"
                aria-label="Home"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-display text-sm shadow-lg shadow-blue-500/25">
                  A
                </div>
                <span className="hidden sm:block font-semibold theme-text text-sm">
                  Akshat<span className="text-blue-500">.</span>
                </span>
              </Link>

              <div className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = activeSection === link.to;
                  return (
                    <Link
                      key={link.name}
                      to={link.to}
                      smooth
                      duration={800}
                      offset={-100}
                      className="relative cursor-pointer"
                      aria-current={isActive ? "page" : undefined}
                    >
                      <motion.span
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                          isActive
                            ? "text-blue-500 bg-blue-500/10"
                            : "theme-text-muted hover:theme-text hover:bg-[var(--surface-hover)]"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                        {link.name}
                      </motion.span>
                      {isActive && (
                        <motion.div
                          layoutId="dock-indicator"
                          className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-500"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <motion.a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.92 }}
                  aria-label="Download resume"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium theme-text-muted hover:text-blue-500 hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  Resume
                </motion.a>

                <motion.button
                  whileTap={{ scale: 0.92 }}
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="p-2.5 rounded-xl theme-text-muted hover:theme-text hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
                >
                  {theme === "dark" ? (
                    <Sun className="w-5 h-5" strokeWidth={1.75} />
                  ) : (
                    <Moon className="w-5 h-5" strokeWidth={1.75} />
                  )}
                </motion.button>

                <button
                  className="lg:hidden p-2.5 rounded-xl theme-text-muted hover:theme-text hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
                  onClick={() => setIsOpen(!isOpen)}
                  aria-label="Toggle menu"
                  aria-expanded={isOpen}
                >
                  {isOpen ? (
                    <X className="w-5 h-5" strokeWidth={1.75} />
                  ) : (
                    <Menu className="w-5 h-5" strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>
      </motion.header>

      <div className="lg:hidden fixed bottom-5 left-4 right-4 z-50 pointer-events-none">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              className="glass rounded-2xl p-2 mb-3 pointer-events-auto shadow-xl"
            >
              <div className="grid grid-cols-4 gap-1">
                {navLinks.map((link, i) => {
                  const Icon = link.icon;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      <Link
                        to={link.to}
                        smooth
                        duration={800}
                        offset={-100}
                        onClick={() => setIsOpen(false)}
                        className={`flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl text-[10px] font-medium cursor-pointer transition-colors ${
                          activeSection === link.to
                            ? "text-blue-500 bg-blue-500/10"
                            : "theme-text-muted"
                        }`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.nav
          className="glass rounded-2xl px-2 py-2 pointer-events-auto shadow-xl"
          layout
          aria-label="Mobile dock"
        >
          <div className="flex items-center justify-around">
            {navLinks.slice(0, 5).map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  to={link.to}
                  smooth
                  duration={800}
                  offset={-100}
                  aria-label={link.name}
                  className={`p-2.5 rounded-xl cursor-pointer transition-colors ${
                    activeSection === link.to
                      ? "text-blue-500 bg-blue-500/10"
                      : "theme-text-muted"
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </Link>
              );
            })}
          </div>
        </motion.nav>
      </div>
    </>
  );
}
