"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PARTICLE_MORPH_VERT, PARTICLE_MORPH_FRAG, makeColor } from "./shaders";

interface ParticleMorphSceneProps {
  primary: string;
  secondary: string;
  particleScale: number;
  scrollProgress: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

export function ParticleMorphScene({
  primary,
  secondary,
  particleScale,
  scrollProgress,
  pointer,
}: ParticleMorphSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  const { geometry, material } = useMemo(() => {
    const count = Math.max(450, Math.floor(1500 * particleScale));
    const pos = new Float32Array(count * 3);
    const targetA = new Float32Array(count * 3);
    const targetB = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const seeds = new Float32Array(count);

    const gridSide = Math.ceil(Math.sqrt(count));

    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 2 * 3;
      const p = 2;
      const q = 3;
      const r = 1.65 + 0.62 * Math.cos(q * t);
      pos[i * 3] = r * Math.cos(p * t);
      pos[i * 3 + 1] = r * Math.sin(p * t);
      pos[i * 3 + 2] = 0.65 * Math.sin(q * t) - 1.2;

      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const sr = 2.4;
      targetA[i * 3] = sr * Math.sin(phi) * Math.cos(theta);
      targetA[i * 3 + 1] = sr * Math.cos(phi);
      targetA[i * 3 + 2] = sr * Math.sin(phi) * Math.sin(theta) - 1.2;

      const gx = (i % gridSide) / gridSide - 0.5;
      const gy = Math.floor(i / gridSide) / gridSide - 0.5;
      targetB[i * 3] = gx * 7.2;
      targetB[i * 3 + 1] = Math.sin(gx * 8.0) * 0.55 + Math.cos(gy * 8.0) * 0.55;
      targetB[i * 3 + 2] = gy * 5.2 - 1.8;

      scales[i] = 0.6 + ((i * 31) % 100) / 140;
      seeds[i] = ((i * 17) % 100) / 100;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aTargetA", new THREE.BufferAttribute(targetA, 3));
    geo.setAttribute("aTargetB", new THREE.BufferAttribute(targetB, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_MORPH_VERT,
      fragmentShader: PARTICLE_MORPH_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uPixelRatio: { value: 1.5 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uColorA: { value: makeColor(primary) },
        uColorB: { value: makeColor(secondary) },
      },
    });

    return { geometry: geo, material: mat };
  }, [particleScale, primary, secondary]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const autoCycle = (Math.sin(t * 0.35) * 0.5 + 0.5) * 0.32;
    const morph = Math.min(1, scrollProgress.current * 1.15 + autoCycle);

    material.uniforms.uTime.value = t;
    material.uniforms.uMorph.value = morph;
    material.uniforms.uPointer.value.set(pointer.current.x, pointer.current.y);
    material.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 1.75);

    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.16;
      const targetX = -pointer.current.y * 0.18;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * Math.min(1, dt * 3);
    }
  });

  return (
    <group ref={groupRef}>
      <points geometry={geometry} material={material} />
    </group>
  );
}
