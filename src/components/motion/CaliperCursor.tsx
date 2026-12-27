"use client";

import React, { useEffect, useState } from "react";

export function CaliperCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (reducedMotion || coarsePointer) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "a, button, [role='button']"
      );
      setActive(Boolean(target));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60] hidden md:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: "transform 85ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <span
        className={`block -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-200 ${
          active
            ? "h-7 w-7 border-[#34D399] bg-[#34D399]/10"
            : "h-4 w-4 border-[#ECEEF2]/40"
        }`}
      />
    </div>
  );
}