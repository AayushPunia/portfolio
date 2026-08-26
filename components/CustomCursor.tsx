"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [currentSection, setCurrentSection] = useState<string | null>(null);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Detect which section we are over
      const target = e.target as HTMLElement;
      const section = target.closest("section");
      if (section && section.id) {
        setCurrentSection(section.id);
      } else {
        setCurrentSection(null);
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible]);

  // Don't render on mobile devices
  if (typeof window !== "undefined" && window.innerWidth < 768) {
    return null;
  }

  // Determine cursor styles based on section
  let cursorColor = "rgba(0, 240, 255, 1)"; // Electric
  let ringColor = "rgba(176, 38, 255, 0.5)"; // Purple
  let hoverRingColor = "rgba(0, 240, 255, 0.8)";
  let hoverBgColor = "rgba(0, 240, 255, 0.1)";
  let cursorText = "";

  if (currentSection === "about") {
    cursorColor = "#FFFFFF";
    ringColor = "rgba(255, 255, 255, 0.2)";
    hoverRingColor = "rgba(255, 255, 255, 0.8)";
    hoverBgColor = "rgba(255, 255, 255, 0.1)";
    cursorText = "READ";
  } else if (currentSection === "projects") {
    cursorColor = "#00FF41"; // Neon Green
    ringColor = "rgba(0, 255, 65, 0.5)";
    hoverRingColor = "rgba(0, 255, 65, 0.8)";
    hoverBgColor = "rgba(0, 255, 65, 0.1)";
    cursorText = "VIEW";
  } else if (currentSection === "experience") {
    cursorColor = "#B026FF"; // Purple
    ringColor = "rgba(176, 38, 255, 0.5)";
    hoverRingColor = "rgba(176, 38, 255, 0.8)";
    hoverBgColor = "rgba(176, 38, 255, 0.1)";
    cursorText = "INFO";
  } else if (currentSection === "contact") {
    cursorColor = "#00F0FF";
    cursorText = "HI";
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Main small dot */}
          <motion.div
            className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[100] flex items-center justify-center whitespace-nowrap"
            style={{ backgroundColor: cursorColor }}
            animate={{
              x: mousePosition.x - 4,
              y: mousePosition.y - 4,
              scale: isHovering ? 0 : 1,
            }}
            transition={{
              type: "tween",
              ease: "backOut",
              duration: 0.15,
            }}
          />
          {/* Outer ring / Text container */}
          <motion.div
            className="fixed top-0 left-0 border rounded-full pointer-events-none z-[100] flex items-center justify-center overflow-hidden"
            animate={{
              x: mousePosition.x - (isHovering ? 40 : 16),
              y: mousePosition.y - (isHovering ? 40 : 16),
              width: isHovering ? 80 : 32,
              height: isHovering ? 80 : 32,
              borderColor: isHovering ? hoverRingColor : ringColor,
              backgroundColor: isHovering ? hoverBgColor : "transparent",
            }}
            transition={{
              type: "tween",
              ease: "backOut",
              duration: 0.2,
            }}
          >
            <AnimatePresence>
              {isHovering && cursorText && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="font-mono text-[10px] font-bold tracking-widest"
                  style={{ color: cursorColor }}
                >
                  {cursorText}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
