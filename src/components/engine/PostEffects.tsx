"use client";

import { EffectComposer, Bloom, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";

interface PostEffectsProps {
  enabled: boolean;
  bloomIntensity?: number;
  bloomThreshold?: number;
}

/**
 * Clamped ACES Filmic post-processing.
 * Keeps highlights luminous without ever washing out or white-outing the viewport.
 */
export function PostEffects({
  enabled,
  bloomIntensity = 0.42,
  bloomThreshold = 0.84,
}: PostEffectsProps) {
  if (!enabled) return null;

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={Math.max(0.78, bloomThreshold)}
        luminanceSmoothing={0.28}
        intensity={Math.min(0.55, bloomIntensity)}
      />
      <Vignette eskil={false} offset={0.22} darkness={0.55} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}
