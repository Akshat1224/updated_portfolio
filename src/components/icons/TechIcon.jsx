import { cn } from "../../utils/cn";
import { resolveTechIcon, getTechLabel } from "../../data/techIcons";
import { Code2 } from "lucide-react";

const SIZE_MAP = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 22,
  xl: 28,
};

export default function TechIcon({
  name,
  size = "md",
  className,
  showLabel = false,
  labelClassName,
}) {
  const config = resolveTechIcon(name);
  const px = typeof size === "number" ? size : SIZE_MAP[size] ?? 18;

  if (!config) {
    return (
      <span
        className={cn("inline-flex items-center gap-1.5", className)}
        title={name}
        aria-label={name}
      >
        <Code2 size={px} className="theme-text-subtle shrink-0" aria-hidden />
        {showLabel && (
          <span className={cn("text-xs font-medium theme-text-muted", labelClassName)}>
            {name}
          </span>
        )}
      </span>
    );
  }

  const Icon = config.icon;

  return (
    <span
      className={cn("inline-flex items-center gap-1.5", className)}
      title={getTechLabel(name)}
      aria-label={getTechLabel(name)}
    >
      <Icon size={px} className={cn("shrink-0", config.color)} aria-hidden />
      {showLabel && (
        <span className={cn("text-xs font-medium theme-text-muted", labelClassName)}>
          {getTechLabel(name)}
        </span>
      )}
    </span>
  );
}
