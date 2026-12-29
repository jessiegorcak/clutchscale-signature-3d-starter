"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import type { BrandTheme, HeroSceneType } from "@/config/themes";
import { useEngineMotion } from "@/components/engine/SmoothScrollProvider";
import { CameraRail } from "@/components/engine/CameraRail";
import { PostEffects } from "@/components/engine/PostEffects";
import type { PerformanceProfile } from "@/components/engine/usePerformanceTier";
import { LightStreamScene } from "./LightStreamScene";
import { MonolithClusterScene } from "./MonolithClusterScene";
import { ParticleMorphScene } from "./ParticleMorphScene";
import { HolographicGlobeScene } from "./HolographicGlobeScene";

interface SignatureCanvasProps {
  theme: BrandTheme;
  sceneOverride?: HeroSceneType;
  perf: PerformanceProfile;
}

export function SignatureCanvas({ theme, sceneOverride, perf }: SignatureCanvasProps) {
  const { scrollProgress, pointer } = useEngineMotion();
  const activeScene = sceneOverride ?? theme.heroScene;

  if (!perf.enableWebGL) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 72% 28%, " +
            theme.colors.glow +
            ", transparent 48%), radial-gradient(circle at 22% 78%, rgba(129, 140, 248, 0.14), transparent 50%), " +
            theme.colors.bg,
        }}
      >
        <svg className="h-full w-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="sig-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke={theme.colors.accent}
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#sig-grid)" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{ backgroundColor: theme.scenePalette.background }}
    >
      <Canvas
        dpr={perf.dpr}
        camera={{ fov: 44, near: 0.25, far: 45, position: [0, 0.3, 8.8] }}
        gl={{
          antialias: perf.tier === "high",
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.95,
        }}
      >
        <color attach="background" args={[theme.scenePalette.background]} />
        <fog attach="fog" args={[theme.scenePalette.fog, 11, 26]} />

        <CameraRail scrollProgress={scrollProgress} pointer={pointer} />

        <Suspense fallback={null}>
          {activeScene === "light-stream" && (
            <LightStreamScene
              primary={theme.scenePalette.primary}
              secondary={theme.scenePalette.secondary}
              tertiary={theme.scenePalette.tertiary}
              particleScale={perf.particleScale}
              scrollProgress={scrollProgress}
              pointer={pointer}
            />
          )}
          {activeScene === "monolith-cluster" && (
            <MonolithClusterScene
              primary={theme.scenePalette.primary}
              secondary={theme.scenePalette.secondary}
              tertiary={theme.scenePalette.tertiary}
              scrollProgress={scrollProgress}
              pointer={pointer}
            />
          )}
          {activeScene === "particle-morph" && (
            <ParticleMorphScene
              primary={theme.scenePalette.primary}
              secondary={theme.scenePalette.secondary}
              particleScale={perf.particleScale}
              scrollProgress={scrollProgress}
              pointer={pointer}
            />
          )}
          {activeScene === "holographic-globe" && (
            <HolographicGlobeScene
              primary={theme.scenePalette.primary}
              secondary={theme.scenePalette.secondary}
              tertiary={theme.scenePalette.tertiary}
              scrollProgress={scrollProgress}
              pointer={pointer}
            />
          )}
        </Suspense>

        <PostEffects
          enabled={perf.enableBloom}
          bloomIntensity={theme.scenePalette.bloomIntensity}
          bloomThreshold={theme.scenePalette.bloomThreshold}
        />
      </Canvas>

      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, transparent 22%, rgba(4, 7, 12, 0.58) 100%)",
        }}
      />
    </div>
  );
}
