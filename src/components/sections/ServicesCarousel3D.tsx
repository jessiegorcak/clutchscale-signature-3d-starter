"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import type { BrandTheme } from "@/config/themes";

interface ServicesCarousel3DProps {
  theme: BrandTheme;
}

/**
 * Interactive 3D perspective services carousel with keyboard, button, and click focus.
 */
export function ServicesCarousel3D({ theme }: ServicesCarousel3DProps) {
  const { services, colors } = theme;
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + services.length) % services.length);
  const next = () => setIndex((i) => (i + 1) % services.length);

  return (
    <section id="services" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: colors.accent }}>
            Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: colors.text }}>
            Interactive 3D Services Deck
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous service"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition hover:bg-white/10"
            style={{ borderColor: colors.border, color: colors.text }}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono text-xs px-2" style={{ color: colors.textMuted }}>
            0{index + 1} / 0{services.length}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next service"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition hover:bg-white/10"
            style={{ borderColor: colors.border, color: colors.text }}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3" style={{ perspective: "1200px" }}>
        {services.map((svc, idx) => {
          const offset = idx - index;
          const isActive = idx === index;
          const rotateY = offset === 0 ? 0 : offset < 0 ? 8 : -8;

          return (
            <motion.div
              key={svc.id}
              onClick={() => setIndex(idx)}
              animate={{
                rotateY,
                scale: isActive ? 1.02 : 0.97,
                y: isActive ? -4 : 0,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="cursor-pointer rounded-2xl border p-6 backdrop-blur-xl"
              style={{
                backgroundColor: colors.surface,
                borderColor: isActive ? colors.accent : colors.border,
                boxShadow: isActive ? "0 24px 60px -20px " + colors.glow : "none",
                transformStyle: "preserve-3d",
              }}
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span style={{ color: colors.accent }}>{svc.badge}</span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px]"
                  style={{
                    backgroundColor: colors.accent + "1a",
                    color: colors.accent,
                  }}
                >
                  {svc.metric}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold" style={{ color: colors.text }}>
                {svc.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: colors.textMuted }}>
                {svc.summary}
              </p>

              <ul className="mt-5 space-y-2 border-t pt-4" style={{ borderColor: colors.border }}>
                {svc.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs" style={{ color: colors.text }}>
                    <Check className="h-3.5 w-3.5 shrink-0" style={{ color: colors.accent }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
