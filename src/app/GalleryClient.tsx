"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { BRAND_THEMES, type HeroSceneType } from "@/config/themes";
import { DemoExperienceShell } from "@/components/sections/DemoExperienceShell";

const HERO_SCENES: { id: HeroSceneType; label: string; tag: string }[] = [
  { id: "monolith-cluster", label: "Floating Monoliths", tag: "Reel / Spatial" },
  { id: "light-stream", label: "Light-Stream Tunnel", tag: "Relay / Neon" },
  { id: "particle-morph", label: "Particle Morph Logo", tag: "GLSL Morph" },
  { id: "holographic-globe", label: "Holographic Globe", tag: "Network / Fresnel" },
];

const SHOWCASE_CARDS = [
  {
    href: "/demo/relay",
    name: "Relay",
    category: "Dark Neon Automation SaaS",
    desc: "Textura-style sweeping lime/emerald GLSL light streams, live interactive workflow-node panel, and sub-second ops storytelling.",
    accent: "#c8ff3d",
    scene: "Light-Stream Tunnel",
  },
  {
    href: "/demo/astra",
    name: "Astra Spatial",
    category: "Futuristic 3D Brand Studio",
    desc: "Floating holographic & glass monoliths on a scroll-driven camera rail with orbital precision rings and WebGL distortion cards.",
    accent: "#7dd3fc",
    scene: "Floating Monoliths",
  },
  {
    href: "/demo/summit",
    name: "Summit Estates",
    category: "Luxury Local Home Engineering",
    desc: "Warm obsidian & brushed gold estate climate/smart-home brand proving 3D elevates high-ticket local service businesses.",
    accent: "#e5b869",
    scene: "Holographic Globe",
  },
];

export function GalleryClient() {
  const [activeScene, setActiveScene] = useState<HeroSceneType>("monolith-cluster");
  const theme = BRAND_THEMES.kit;

  const heroExtra = (
    <div className="mt-12 space-y-6">
      {/* Live 4-Scene Switcher */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3 backdrop-blur-xl"
        style={{ backgroundColor: theme.colors.surface, borderColor: theme.colors.border }}
      >
        <div className="flex items-center gap-2 px-2 font-mono text-xs" style={{ color: theme.colors.accent }}>
          <Sparkles className="h-3.5 w-3.5" />
          <span>Live 3D Hero Scene Switcher:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {HERO_SCENES.map((s) => {
            const selected = activeScene === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveScene(s.id)}
                className="rounded-xl border px-3 py-1.5 font-mono text-xs transition"
                style={{
                  borderColor: selected ? theme.colors.accent : theme.colors.border,
                  backgroundColor: selected ? theme.colors.accent : "rgba(0,0,0,0.3)",
                  color: selected ? theme.colors.accentText : theme.colors.textMuted,
                }}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Full Live Showcase Demo Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {SHOWCASE_CARDS.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group flex flex-col justify-between rounded-2xl border p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1"
            style={{
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            }}
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span style={{ color: card.accent }}>{card.category}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: card.accent }}
                />
              </div>
              <h2 className="mt-2 font-display text-xl font-semibold" style={{ color: theme.colors.text }}>
                {card.name}
              </h2>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: theme.colors.textMuted }}>
                {card.desc}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t pt-3 font-mono text-[11px]" style={{ borderColor: theme.colors.border }}>
              <span style={{ color: theme.colors.textMuted }}>Scene: {card.scene}</span>
              <span style={{ color: card.accent }}>Open live demo →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );

  return <DemoExperienceShell theme={theme} sceneOverride={activeScene} heroExtra={heroExtra} />;
}
