"use client";

import React, { createContext, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface EngineMotionState {
  /** Normalized document scroll progress 0..1, mutated in-place (zero React re-renders) */
  scrollProgress: React.MutableRefObject<number>;
  /** Normalized pointer coordinates -1..1, mutated in-place (zero React re-renders) */
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  /** Smoothly jump to a section selector or Y offset */
  scrollToTarget: (target: string | number) => void;
}

const MotionContext = createContext<EngineMotionState | null>(null);

export function useEngineMotion(): EngineMotionState {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error("useEngineMotion must be used inside SmoothScrollProvider");
  }
  return ctx;
}

export function SmoothScrollProvider({
  children,
  disabled = false,
}: {
  children: React.ReactNode;
  disabled?: boolean;
}) {
  const scrollProgress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      scrollProgress.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
      pointer.current.x = Math.max(-1, Math.min(1, nx));
      pointer.current.y = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (disabled || prefersReduced) {
      return () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("scroll", updateScroll);
      };
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", () => {
      updateScroll();
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", updateScroll);
    };
  }, [disabled]);

  const scrollToTarget = (target: string | number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 1.0 });
      return;
    }
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionContext.Provider value={{ scrollProgress, pointer, scrollToTarget }}>
      {children}
    </MotionContext.Provider>
  );
}
