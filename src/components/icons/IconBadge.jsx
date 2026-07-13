import { motion } from "framer-motion";
import { cn } from "../../utils/cn";
import TechIcon from "./TechIcon";
import { getTechLabel } from "../../data/techIcons";

export default function IconBadge({
  name,
  index = 0,
  className,
  iconSize = "lg",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        delay: index * 0.03,
        type: "spring",
        stiffness: 260,
        damping: 22,
      }}
      whileHover={{ y: -4, scale: 1.04 }}
      className={cn(
        "group flex flex-col items-center justify-center gap-2.5 p-4 rounded-2xl",
        "theme-surface cursor-default",
        "hover:border-blue-500/30 hover:shadow-[0_8px_28px_var(--glow)]",
        "transition-[box-shadow,border-color] duration-300",
        className,
      )}
      role="listitem"
      aria-label={getTechLabel(name)}
    >
      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--surface-hover)] group-hover:shadow-[0_0_20px_var(--glow)] transition-shadow duration-300">
        <TechIcon name={name} size={iconSize} />
      </div>
      <span className="text-xs font-medium theme-text-muted text-center leading-tight group-hover:theme-text transition-colors">
        {getTechLabel(name)}
      </span>
    </motion.div>
  );
}
