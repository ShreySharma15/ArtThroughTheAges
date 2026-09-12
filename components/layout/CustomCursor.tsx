"use client";

import React, { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice] = useState(() =>
    typeof window !== "undefined" ? !window.matchMedia("(pointer: fine)").matches : true
  );

  useEffect(() => {
    // Only enable custom cursor on devices with fine pointer (mouse/trackpad)
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) return;

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseEnter = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest("button, a, [role='button'], input, [data-interactive='true']");
      setIsHovered(!!interactive);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousemove", checkHover);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousemove", checkHover);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div
      className="pointer-events-none fixed z-50 transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {/* Outer Lens Ring */}
      <div
        className={`rounded-full border transition-all duration-300 ease-out flex items-center justify-center ${
          isHovered
            ? "w-12 h-12 border-amber-400 bg-amber-400/10 scale-125 shadow-[0_0_15px_rgba(212,175,55,0.4)]"
            : "w-6 h-6 border-amber-500/40 bg-transparent scale-100"
        }`}
      >
        {/* Center Point */}
        <div
          className={`rounded-full transition-all duration-200 ${
            isHovered ? "w-1.5 h-1.5 bg-amber-300" : "w-1 h-1 bg-amber-400"
          }`}
        />
      </div>
    </div>
  );
}
