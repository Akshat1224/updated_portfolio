import { motion } from "framer-motion";
import { cn } from "../../utils/cn";
import TechIcon from "./TechIcon";
import { getTechLabel } from "../../data/techIcons";

export default function IconChip({
  name,
  showLabel = true,
  size = "sm",
  className,
  animated = true,
}) {
  const Wrapper = animated ? motion.span : "span";
  const motionProps = animated
    ? {
        whileHover: { scale: 1.05 },
        whileTap: { scale: 0.97 },
      }
    : {};

  return (
    <Wrapper
      {...motionProps}
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg",
        "theme-surface text-xs font-medium",
        "hover:border-blue-500/25 hover:shadow-[0_4px_16px_var(--glow)]",
        "transition-[box-shadow,border-color] duration-200",
        className,
      )}
      title={getTechLabel(name)}
      aria-label={getTechLabel(name)}
    >
      <TechIcon name={name} size={size} />
      {showLabel && (
        <span className="theme-text-muted whitespace-nowrap">
          {getTechLabel(name)}
        </span>
      )}
    </Wrapper>
  );
}

/** Renders a flex-wrap row of icon chips */
export function IconChipRow({ items, className, showLabel = true, size = "sm" }) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)} role="list">
      {items.map((item) => (
        <IconChip key={item} name={item} showLabel={showLabel} size={size} />
      ))}
    </div>
  );
}
