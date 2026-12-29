"use client";

import Link from "next/link";
import { useState } from "react";
import { Zap, Menu, X, Layers } from "lucide-react";
import type { BrandTheme } from "@/config/themes";
import { useEngineMotion } from "@/components/engine/SmoothScrollProvider";
import type { PerformanceProfile } from "@/components/engine/usePerformanceTier";

interface FastNavProps {
  theme: BrandTheme;
  perf: PerformanceProfile;
  staticMode: boolean;
  onToggleStaticMode: () => void;
}

const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "Book", href: "#contact" },
];

export function FastNav({ theme, perf, staticMode, onToggleStaticMode }: FastNavProps) {
  const { scrollToTarget } = useEngineMotion();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleJump = (href: string) => {
    setMobileOpen(false);
    scrollToTarget(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Keyboard skip-to-content link for a11y & instant reachability */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        style={{ backgroundColor: theme.colors.accent, color: theme.colors.accentText }}
      >
        Skip to content
      </a>

      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6">
        <div
          className="flex items-center justify-between rounded-2xl border px-4 py-2.5 backdrop-blur-xl"
          style={{
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          }}
        >
          {/* Brand mark */}
          <div className="flex items-center gap-3">
            <Link
              href={theme.id === "kit" ? "/" : "/demo/" + theme.id}
              className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight"
              style={{ color: theme.colors.text }}
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold"
                style={{
                  backgroundColor: theme.colors.accent,
                  color: theme.colors.accentText,
                }}
              >
                <Zap className="h-4 w-4" />
              </span>
              <span>{theme.name}</span>
            </Link>
            {theme.id !== "kit" && (
              <Link
                href="/"
                className="hidden items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition hover:opacity-100 sm:inline-flex opacity-80"
                style={{
                  borderColor: theme.colors.border,
                  color: theme.colors.textMuted,
                }}
              >
                <Layers className="h-3 w-3" />
                Kit Index
              </Link>
            )}
          </div>

          {/* Instant Fast-Nav */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleJump(item.href)}
                className="rounded-lg px-3 py-1.5 text-sm font-medium transition hover:bg-white/5"
                style={{ color: theme.colors.textMuted }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Status pill + Reduced-3D toggle + CTA */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleStaticMode}
              title="Toggle 3D / Fast Reader Mode"
              className="hidden items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] transition hover:bg-white/5 lg:inline-flex"
              style={{
                borderColor: theme.colors.border,
                color: theme.colors.textMuted,
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: theme.colors.accent }}
              />
              {staticMode ? "Static Mode" : "3D · " + perf.tier}
            </button>

            <button
              type="button"
              onClick={() => handleJump("#contact")}
              className="rounded-full px-4 py-1.5 text-xs font-semibold tracking-tight transition hover:brightness-110 sm:text-sm"
              style={{
                backgroundColor: theme.colors.accent,
                color: theme.colors.accentText,
              }}
            >
              {theme.hero.primaryCta}
            </button>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border md:hidden"
              style={{
                borderColor: theme.colors.border,
                color: theme.colors.text,
              }}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div
            className="mt-2 rounded-2xl border p-3 backdrop-blur-xl md:hidden"
            style={{
              backgroundColor: theme.colors.bgElevated,
              borderColor: theme.colors.border,
            }}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleJump(item.href)}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-white/5"
                  style={{ color: theme.colors.text }}
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-2 flex items-center justify-between border-t pt-2" style={{ borderColor: theme.colors.border }}>
                <Link
                  href="/"
                  className="text-xs font-mono"
                  style={{ color: theme.colors.accent }}
                >
                  All 3D Demos →
                </Link>
                <button
                  type="button"
                  onClick={onToggleStaticMode}
                  className="rounded-full border px-2.5 py-1 font-mono text-[11px]"
                  style={{ borderColor: theme.colors.border, color: theme.colors.textMuted }}
                >
                  {staticMode ? "Enable 3D" : "Static Mode"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
