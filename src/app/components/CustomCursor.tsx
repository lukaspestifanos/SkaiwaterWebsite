import { useEffect, useCallback, useRef } from "react";
import { motion, useMotionValue, animate } from "motion/react";

export function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringScale = useMotionValue(0);
  const ringOpacity = useMotionValue(0);
  const scaleVal = useMotionValue(1);
  const visibleRef = useRef(false);
  const svgRef = useRef<HTMLDivElement>(null);

  const triggerClickRing = useCallback(() => {
    ringScale.set(0);
    ringOpacity.set(0.6);
    animate(ringScale, 2.5, { duration: 0.4, ease: "easeOut" });
    animate(ringOpacity, 0, { duration: 0.4, ease: "easeOut" });
    // Quick press scale
    animate(scaleVal, 0.75, { duration: 0.05 }).then(() => {
      animate(scaleVal, 1, { duration: 0.1 });
    });
  }, [ringScale, ringOpacity, scaleVal]);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visibleRef.current && svgRef.current) {
        svgRef.current.style.opacity = "1";
        visibleRef.current = true;
      }
    };

    const handleDown = () => triggerClickRing();

    const handleLeave = () => {
      if (svgRef.current) svgRef.current.style.opacity = "0";
      visibleRef.current = false;
    };
    const handleEnter = () => {
      if (svgRef.current) svgRef.current.style.opacity = "1";
      visibleRef.current = true;
    };

    document.addEventListener("mousemove", handleMove);
    document.addEventListener("mousedown", handleDown);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mousedown", handleDown);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [cursorX, cursorY, triggerClickRing]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      {/* Cursor — follows mouse instantly, no spring delay */}
      <motion.div
        ref={svgRef}
        style={{ x: cursorX, y: cursorY, scale: scaleVal, opacity: 0 }}
        className="fixed top-0 left-0 z-[10000] pointer-events-none will-change-transform"
      >
        <svg
          width="28"
          height="34"
          viewBox="0 0 28 34"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.6))" }}
        >
          <path
            d="M2 2L2 28L8.5 21.5L14 32L18 30L12.5 19.5L22 19.5L2 2Z"
            fill="#2bff6e"
            stroke="#0a0a0a"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {/* Click ripple */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          scale: ringScale,
          opacity: ringOpacity,
        }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none will-change-transform"
      >
        <div
          className="w-10 h-10 rounded-full border-2"
          style={{ borderColor: "#2bff6e", transform: "translate(-50%, -50%)" }}
        />
      </motion.div>
    </>
  );
}
