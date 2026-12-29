"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { BrandTheme } from "@/config/themes";

interface ScrollStoryChapterProps {
  theme: BrandTheme;
}

/**
 * Scroll-driven narrative chapters paired with instant-jump chapter pills
 * so visitors can either glide through the 3D rail or jump immediately.
 */
export function ScrollStoryChapter({ theme }: ScrollStoryChapterProps) {
  const [active, setActive] = useState(0);
  const { chapters, colors } = theme;

  return (
    <section id="story" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: colors.accent }}>
            Architecture in motion
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: colors.text }}>
            Built for depth, engineered for clarity.
          </h2>
        </div>

        {/* Instant chapter jump pills */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Story chapters">
          {chapters.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              role="tab"
              aria-selected={active === idx}
              onClick={() => setActive(idx)}
              className="rounded-full border px-3.5 py-1.5 font-mono text-xs transition"
              style={{
                borderColor: active === idx ? colors.accent : colors.border,
                backgroundColor: active === idx ? colors.accent : colors.surface,
                color: active === idx ? colors.accentText : colors.textMuted,
              }}
            >
              {ch.index} · {ch.eyebrow}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {chapters.map((ch, idx) => {
          const isFocused = active === idx;
          return (
            <motion.article
              key={ch.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              onClick={() => setActive(idx)}
              className="group cursor-pointer rounded-2xl border p-6 backdrop-blur-xl transition duration-300"
              style={{
                backgroundColor: colors.surface,
                borderColor: isFocused ? colors.accent : colors.border,
                boxShadow: isFocused ? "0 0 36px -12px " + colors.glow : "none",
              }}
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span style={{ color: colors.accent }}>{ch.index}</span>
                <span style={{ color: colors.textMuted }}>{ch.eyebrow}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug" style={{ color: colors.text }}>
                {ch.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: colors.textMuted }}>
                {ch.body}
              </p>
              <div
                className="mt-6 flex items-baseline justify-between border-t pt-4"
                style={{ borderColor: colors.border }}
              >
                <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: colors.textMuted }}>
                  {ch.statLabel}
                </span>
                <span className="font-display text-lg font-semibold" style={{ color: colors.accent }}>
                  {ch.statValue}
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
