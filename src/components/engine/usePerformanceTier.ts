"use client";

import { useEffect, useState } from "react";

export type PerformanceTier = "high" | "medium" | "low" | "fallback";

export interface PerformanceProfile {
  tier: PerformanceTier;
  dpr: [number, number];
  particleScale: number;
  enableBloom: boolean;
  enableWebGL: boolean;
  reducedMotion: boolean;
  gpuLabel: string;
}

const DEFAULT_PROFILE: PerformanceProfile = {
  tier: "high",
  dpr: [1, 1.5],
  particleScale: 1,
  enableBloom: true,
  enableWebGL: true,
  reducedMotion: false,
  gpuLabel: "detecting",
};

function detectWebGLRenderer(): { supported: boolean; renderer: string } {
  if (typeof window === "undefined") return { supported: true, renderer: "ssr" };
  try {
    const canvas = document.createElement("canvas");
    const gl =
      (canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) as WebGL2RenderingContext | null) ||
      (canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) as WebGLRenderingContext | null);
    if (!gl) return { supported: false, renderer: "none" };
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = ext
      ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "webgl")
      : "webgl";
    return { supported: true, renderer };
  } catch {
    return { supported: false, renderer: "error" };
  }
}

export function usePerformanceTier(forceFallback = false): PerformanceProfile {
  const [profile, setProfile] = useState<PerformanceProfile>(DEFAULT_PROFILE);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const compute = () => {
      const reducedMotion = mq.matches;
      const { supported, renderer } = detectWebGLRenderer();

      if (forceFallback || reducedMotion || !supported) {
        setProfile({
          tier: "fallback",
          dpr: [1, 1],
          particleScale: 0,
          enableBloom: false,
          enableWebGL: false,
          reducedMotion,
          gpuLabel: supported ? (reducedMotion ? "reduced-motion" : "manual-fallback") : "no-webgl",
        });
        return;
      }

      const isMobile = window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency || 4;
      const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8;
      const isSoftware = /swiftshader|llvmpipe|software/i.test(renderer);

      if (isSoftware) {
        setProfile({
          tier: "medium",
          dpr: [1, 1.15],
          particleScale: 0.55,
          enableBloom: true,
          enableWebGL: true,
          reducedMotion: false,
          gpuLabel: "SwiftShader",
        });
        return;
      }

      if (isMobile || cores <= 4 || mem <= 4) {
        setProfile({
          tier: "low",
          dpr: [1, 1.2],
          particleScale: 0.45,
          enableBloom: false,
          enableWebGL: true,
          reducedMotion: false,
          gpuLabel: isMobile ? "Mobile GPU" : renderer.slice(0, 28),
        });
        return;
      }

      if (cores <= 6 || mem <= 8) {
        setProfile({
          tier: "medium",
          dpr: [1, 1.35],
          particleScale: 0.72,
          enableBloom: true,
          enableWebGL: true,
          reducedMotion: false,
          gpuLabel: renderer.slice(0, 28),
        });
        return;
      }

      setProfile({
        tier: "high",
        dpr: [1, 1.75],
        particleScale: 1,
        enableBloom: true,
        enableWebGL: true,
        reducedMotion: false,
        gpuLabel: renderer.slice(0, 28),
      });
    };

    compute();
    mq.addEventListener("change", compute);
    window.addEventListener("resize", compute, { passive: true });
    return () => {
      mq.removeEventListener("change", compute);
      window.removeEventListener("resize", compute);
    };
  }, [forceFallback]);

  return profile;
}
