import { useState, useEffect } from "react";

/**
 * Hook to detect if device is mobile/touch-enabled
 * Returns true if device supports touch or has small viewport
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check for touch support
    const hasTouch = () => {
      return (
        window.matchMedia("(pointer:coarse)").matches ||
        window.matchMedia("(hover:none)").matches ||
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent,
        )
      );
    };

    setIsMobile(hasTouch());

    // Listen for resize to update mobile state
    const handleResize = () => {
      setIsMobile(hasTouch());
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile;
}
