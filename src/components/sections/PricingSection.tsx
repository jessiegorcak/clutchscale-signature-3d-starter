"use client";

import { Check } from "lucide-react";
import type { BrandTheme } from "@/config/themes";
import { useEngineMotion } from "@/components/engine/SmoothScrollProvider";

interface PricingSectionProps {
  theme: BrandTheme;
}

export function PricingSection({ theme }: PricingSectionProps) {
  const { pricing, colors } = theme;
  const { scrollToTarget } = useEngineMotion();

  return (
    <section id="pricing" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: colors.accent }}>
          Transparent Investment
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: colors.text }}>
          Clear scope. Fixed timelines. Zero guesswork.
        </h2>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {pricing.map((tier) => (
          <div
            key={tier.id}
            className="flex flex-col justify-between rounded-2xl border p-6 backdrop-blur-xl"
            style={{
              backgroundColor: colors.surface,
              borderColor: tier.featured ? colors.accent : colors.border,
              boxShadow: tier.featured ? "0 24px 64px -20px " + colors.glow : "none",
            }}
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold" style={{ color: colors.text }}>
                  {tier.name}
                </h3>
                {tier.featured && (
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                    style={{ backgroundColor: colors.accent, color: colors.accentText }}
                  >
                    Most Popular
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold tracking-tight" style={{ color: colors.text }}>
                  {tier.price}
                </span>
                <span className="font-mono text-xs" style={{ color: colors.textMuted }}>
                  / {tier.cadence}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed" style={{ color: colors.textMuted }}>
                {tier.tagline}
              </p>

              <ul className="mt-6 space-y-2.5 border-t pt-5" style={{ borderColor: colors.border }}>
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm" style={{ color: colors.text }}>
                    <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: colors.accent }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => scrollToTarget("#contact")}
              className="mt-8 w-full rounded-xl px-4 py-3 text-sm font-semibold transition hover:brightness-110"
              style={{
                backgroundColor: tier.featured ? colors.accent : "rgba(255,255,255,0.06)",
                color: tier.featured ? colors.accentText : colors.text,
                border: tier.featured ? "none" : "1px solid " + colors.border,
              }}
            >
              {tier.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
