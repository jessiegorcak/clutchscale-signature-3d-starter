"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, PlayCircle } from "lucide-react";
import type { BrandTheme, HeroSceneType } from "@/config/themes";
import { SmoothScrollProvider, useEngineMotion } from "@/components/engine/SmoothScrollProvider";
import { usePerformanceTier } from "@/components/engine/usePerformanceTier";
import { SignatureCursor } from "@/components/ui/SignatureCursor";
import { Preloader } from "@/components/ui/Preloader";
import { PageTransition } from "@/components/ui/PageTransition";
import { FastNav } from "./FastNav";
import { WorkflowNodePanel } from "./WorkflowNodePanel";
import { ScrollStoryChapter } from "./ScrollStoryChapter";
import { ServicesCarousel3D } from "./ServicesCarousel3D";
import { CaseStudyCards } from "./CaseStudyCards";
import { TestimonialMarquee } from "./TestimonialMarquee";
import { PricingSection } from "./PricingSection";
import { ContactBookingCTA } from "./ContactBookingCTA";
import { SignatureFooter } from "./SignatureFooter";

const DynamicSignatureCanvas = dynamic(
  () => import("@/components/scenes/SignatureCanvas").then((m) => m.SignatureCanvas),
  { ssr: false }
);

interface DemoExperienceShellProps {
  theme: BrandTheme;
  sceneOverride?: HeroSceneType;
  heroExtra?: React.ReactNode;
}

function DemoInner({ theme, sceneOverride, heroExtra }: DemoExperienceShellProps) {
  const [staticMode, setStaticMode] = useState(false);
  const perf = usePerformanceTier(staticMode);
  const { scrollToTarget } = useEngineMotion();
  const { colors, hero } = theme;

  return (
    <div
      className="relative min-h-screen overflow-x-clip"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      <Preloader theme={theme} />
      <SignatureCursor accent={colors.accent} />
      <DynamicSignatureCanvas theme={theme} sceneOverride={sceneOverride} perf={perf} />

      <FastNav
        theme={theme}
        perf={perf}
        staticMode={staticMode}
        onToggleStaticMode={() => setStaticMode((v) => !v)}
      />

      <PageTransition>
        <main id="main-content" className="relative z-10">
          {/* First-viewport Hero: clear headline, clear CTAs, and live interactive panel above the fold */}
          <section className="mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6 lg:pt-32">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="relative rounded-3xl p-4 sm:p-6 lg:col-span-6" style={{ background: "radial-gradient(circle at 35% 45%, rgba(4, 7, 12, 0.72), rgba(4, 7, 12, 0.25) 75%, transparent 100%)" }}>
                <div
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] backdrop-blur-md"
                  style={{
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    color: colors.accent,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: colors.accent }}
                  />
                  {hero.eyebrow}
                </div>

                <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="block">{hero.headline}</span>
                  <span
                    className="block italic font-normal"
                    style={{ color: colors.accent }}
                  >
                    {hero.headlineItalic}
                  </span>
                </h1>

                <p
                  className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
                  style={{ color: colors.textMuted }}
                >
                  {hero.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToTarget("#contact")}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:brightness-110"
                    style={{
                      backgroundColor: colors.accent,
                      color: colors.accentText,
                      boxShadow: "0 12px 32px -10px " + colors.glow,
                    }}
                  >
                    {hero.primaryCta}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToTarget("#work")}
                    className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium backdrop-blur-md transition hover:bg-white/5"
                    style={{
                      borderColor: colors.border,
                      backgroundColor: colors.surface,
                      color: colors.text,
                    }}
                  >
                    <PlayCircle className="h-4 w-4" style={{ color: colors.accent }} />
                    {hero.secondaryCta}
                  </button>
                </div>

                <p className="mt-4 font-mono text-[11px]" style={{ color: colors.textMuted }}>
                  {hero.footnote}
                </p>
              </div>

              <div className="lg:col-span-6">
                <WorkflowNodePanel theme={theme} />
              </div>
            </div>

            {heroExtra}
          </section>

          <ScrollStoryChapter theme={theme} />
          <ServicesCarousel3D theme={theme} />
          <CaseStudyCards theme={theme} enableWebGL={perf.enableWebGL && perf.tier !== "low"} />
          <TestimonialMarquee theme={theme} />
          <PricingSection theme={theme} />
          <ContactBookingCTA theme={theme} />
        </main>
      </PageTransition>

      <SignatureFooter theme={theme} />
    </div>
  );
}

export function DemoExperienceShell(props: DemoExperienceShellProps) {
  return (
    <SmoothScrollProvider>
      <DemoInner {...props} />
    </SmoothScrollProvider>
  );
}
