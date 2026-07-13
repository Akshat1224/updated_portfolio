import { useTheme } from "../context/ThemeContext";

export default function BackgroundEffects() {
  const { theme } = useTheme();
  const gridColor = theme === "light" ? "#94a3b822" : "#4f4f4f2e";

  return (
    <>
      <div
        className="fixed inset-0 z-[-2] min-h-screen w-full transition-colors duration-500"
        style={{ backgroundColor: "var(--bg)" }}
      >
        <div
          className="absolute inset-0 bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
          style={{
            backgroundImage: `linear-gradient(to right, ${gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)`,
          }}
        />
      </div>
      <div
        className="fixed inset-0 z-[-1] min-h-screen w-full opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </>
  );
}
