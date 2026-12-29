"use client";

import { useEffect, useState } from "react";
import type { BrandTheme } from "@/config/themes";

interface PreloaderProps {
  theme: BrandTheme;
}

/**
 * Fast, non-blocking progress preloader (~420ms) with instant skip button
 * and immediate pointer-events release so content is always reachable.
 */
export function Preloader({ theme }: PreloaderProps) {
  const [progress, setProgress] = useState(24);
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setRemoved(true);
      return;
    }

    const t1 = setTimeout(() => setProgress(68), 90);
    const t2 = setTimeout(() => setProgress(100), 220);
    const t3 = setTimeout(() => setFading(true), 360);
    const t4 = setTimeout(() => setRemoved(true), 680);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={
        "fixed inset-0 z-[70] flex flex-col items-center justify-center px-6 transition-opacity duration-300 " +
        (fading ? "pointer-events-none opacity-0" : "opacity-100")
      }
      style={{ backgroundColor: theme.colors.bg }}
      role="status"
      aria-live="polite"
    >
      <div className="w-full max-w-xs space-y-4">
        <div className="flex items-center justify-between font-mono text-xs tracking-wider uppercase">
          <span style={{ color: theme.colors.text }}>{theme.name}</span>
          <span style={{ color: theme.colors.accent }}>{progress}%</span>
        </div>
        <div
          className="h-1 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: theme.colors.border }}
        >
          <div
            className="h-full rounded-full transition-all duration-150 ease-out"
            style={{ backgroundColor: theme.colors.accent, width: progress + "%" }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px]" style={{ color: theme.colors.textMuted }}>
          <span>Initializing WebGL stage</span>
          <button
            type="button"
            onClick={() => setRemoved(true)}
            className="underline underline-offset-4 hover:opacity-100 opacity-80"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
