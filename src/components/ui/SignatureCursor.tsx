"use client";

import { useEffect, useRef } from "react";

interface SignatureCursorProps {
  accent: string;
}

/**
 * Interactive magnetic cursor using refs + requestAnimationFrame (zero React re-renders).
 * Automatically hidden on touch devices or prefers-reduced-motion.
 */
export function SignatureCursor({ accent }: SignatureCursorProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse || reduced) return;

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let hovered = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      const el = e.target as HTMLElement | null;
      hovered = Boolean(el?.closest("a, button, [data-interactive='true']"));
    };

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;

      if (ringRef.current) {
        const scale = hovered ? 1.55 : 1;
        ringRef.current.style.transform =
          "translate3d(" + (pos.x - 18) + "px, " + (pos.y - 18) + "px, 0) scale(" + scale + ")";
        ringRef.current.style.opacity = target.x < 0 ? "0" : "0.75";
      }
      if (dotRef.current) {
        dotRef.current.style.transform =
          "translate3d(" + (target.x - 3) + "px, " + (target.y - 3) + "px, 0)";
        dotRef.current.style.opacity = target.x < 0 ? "0" : "1";
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 hidden h-9 w-9 rounded-full border transition-opacity duration-200 md:block"
        style={{
          borderColor: accent,
          opacity: 0,
          boxShadow: "0 0 14px " + accent + "40",
        }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 hidden h-1.5 w-1.5 rounded-full md:block"
        style={{
          backgroundColor: accent,
          opacity: 0,
        }}
      />
    </>
  );
}
