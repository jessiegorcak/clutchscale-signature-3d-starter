"use client";

import Link from "next/link";
import type { BrandTheme } from "@/config/themes";

interface SignatureFooterProps {
  theme: BrandTheme;
}

const DEMO_LINKS = [
  { href: "/", label: "Kit Gallery" },
  { href: "/demo/relay", label: "Relay (Neon Ops)" },
  { href: "/demo/astra", label: "Astra (Spatial 3D)" },
  { href: "/demo/summit", label: "Summit (Luxury Local)" },
];

export function SignatureFooter({ theme }: SignatureFooterProps) {
  const { colors } = theme;

  return (
    <footer className="relative z-10 border-t py-12 backdrop-blur-md" style={{ borderColor: colors.border, backgroundColor: "rgba(4, 7, 10, 0.72)" }}>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <div className="font-display text-base font-semibold" style={{ color: colors.text }}>
            {theme.name}
          </div>
          <p className="mt-1 text-xs" style={{ color: colors.textMuted }}>
            {theme.tagline} · Powered by Signature 3D Kit
          </p>
        </div>

        <nav aria-label="Showcase demos" className="flex flex-wrap gap-3 font-mono text-xs">
          {DEMO_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg border px-3 py-1.5 transition hover:bg-white/5"
              style={{ borderColor: colors.border, color: colors.textMuted }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
