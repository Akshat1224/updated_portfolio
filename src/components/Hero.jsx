import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { ArrowRight, Download, Sparkles, Radio } from "lucide-react";
import DecryptedText from "./DecryptedText";
import RotatingText from "./RotatingText";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [doneTyping, setDoneTyping] = useState(false);

  const fullText =
    "I craft scalable backends, elegant UIs, and AI-powered solutions — from zero to production.";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        setDoneTyping(true);
        clearInterval(timer);
      }
    }, 28);
    return () => clearInterval(timer);
  }, [fullText]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden"
    >
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-600/10 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-8 flex-wrap"
        >
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 dark:text-emerald-400 text-sm font-medium">
            <Radio className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
            Available for Opportunities
          </span>
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full theme-surface theme-text-muted text-sm font-medium">
            <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0" strokeWidth={1.75} />
            Currently @ Infosys — Specialist Programmer
          </span>
        </motion.div>

        <div className="mb-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display tracking-tight theme-text leading-[1.1]"
          >
            <DecryptedText
              text="Hi, I'm Akshat"
              animateOn="view"
              sequential
              revealDirection="start"
              speed={45}
              className="theme-text"
              encryptedClassName="text-blue-500/40"
            />
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-4 min-h-[3rem] flex items-center justify-center"
          >
            <RotatingText
              texts={[
                "UI Developer",
                "Backend Developer",
                "Full Stack Developer",
              ]}
              mainClassName="text-xl md:text-3xl font-semibold text-blue-500"
              elementLevelClassName="text-blue-500"
              rotationInterval={2800}
              staggerDuration={0.03}
            />
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-lg md:text-xl theme-text-muted max-w-2xl mx-auto mb-10 leading-relaxed min-h-[3rem]"
        >
          {typedText}
          {!doneTyping && (
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block ml-0.5 w-0.5 h-5 bg-blue-500 align-middle"
            />
          )}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link
            to="projects"
            smooth
            duration={800}
            offset={-100}
            className="w-full sm:w-auto cursor-pointer"
          >
            <MagneticButton className="inline-flex items-center justify-center gap-2 whitespace-nowrap px-7 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold transition-all duration-300 shadow-[0_0_25px_rgba(59,130,246,0.4)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] w-full sm:w-auto">
              View My Work <ArrowRight className="w-[18px] h-[18px] shrink-0" strokeWidth={1.75} />
            </MagneticButton>
          </Link>
          <MagneticButton
            as="a"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap px-7 py-3.5 theme-surface hover:bg-[var(--surface-hover)] theme-text rounded-full font-semibold transition-all duration-300 w-full sm:w-auto"
          >
            <Download className="w-[18px] h-[18px] shrink-0" strokeWidth={1.75} /> Download Resume
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs theme-text-subtle uppercase tracking-widest">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-blue-500 to-transparent"
        />
      </motion.div>
    </section>
  );
}
