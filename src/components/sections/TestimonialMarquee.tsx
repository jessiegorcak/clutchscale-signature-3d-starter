"use client";

import type { BrandTheme } from "@/config/themes";

interface TestimonialMarqueeProps {
  theme: BrandTheme;
}

export function TestimonialMarquee({ theme }: TestimonialMarqueeProps) {
  const { testimonials, colors } = theme;
  const doubled = [...testimonials, ...testimonials];

  return (
    <section aria-label="Client testimonials" className="relative z-10 overflow-hidden py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: colors.accent }}>
          Client Signal
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl" style={{ color: colors.text }}>
          Built for teams that refuse to blend in.
        </h2>
      </div>

      <div className="group mt-8 flex overflow-hidden">
        <div className="flex w-max animate-marquee gap-5 px-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap">
          {doubled.map((item, idx) => (
            <figure
              key={item.author + "-" + idx}
              className="w-[320px] shrink-0 rounded-2xl border p-5 backdrop-blur-xl sm:w-[380px]"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <blockquote className="text-sm leading-relaxed" style={{ color: colors.text }}>
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 flex items-center justify-between border-t pt-3 text-xs" style={{ borderColor: colors.border }}>
                <span className="font-semibold" style={{ color: colors.text }}>
                  {item.author}
                </span>
                <span className="font-mono text-[11px]" style={{ color: colors.accent }}>
                  {item.role} · {item.company}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
