import { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: true,
  theme: "dark",
  darkMode: true,
  securityLevel: "loose",
  themeVariables: {
    primaryColor: "#1a1f35",
    primaryBorderColor: "#3f46e6",
    lineColor: "#475569",
    secondBkgColor: "#334155",
    tertiaryColor: "#1e293b",
    fontFamily: "system-ui, -apple-system, sans-serif",
    fontSize: "14px",
    primaryTextColor: "#e2e8f0",
  },
});

export default function MermaidDiagram({ diagram, className = "" }) {
  const mermaidRef = useRef(null);

  useEffect(() => {
    if (mermaidRef.current) {
      mermaidRef.current.innerHTML = diagram;
      try {
        mermaid.contentLoaded();
      } catch (e) {
        console.error("Mermaid render error:", e);
      }
    }
  }, [diagram]);

  return (
    <div
      ref={mermaidRef}
      className={`mermaid overflow-x-auto flex justify-center [&_svg]:max-w-full [&_svg]:h-auto ${className}`}
    />
  );
}
