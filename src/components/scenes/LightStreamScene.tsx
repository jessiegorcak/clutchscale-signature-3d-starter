"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  LIGHT_STREAM_VERT,
  LIGHT_STREAM_FRAG,
  PARTICLE_MORPH_VERT,
  PARTICLE_MORPH_FRAG,
  makeColor,
} from "./shaders";

interface LightStreamSceneProps {
  primary: string;
  secondary: string;
  tertiary: string;
  particleScale: number;
  scrollProgress: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

export function LightStreamScene({
  primary,
  secondary,
  tertiary,
  particleScale,
  scrollProgress,
  pointer,
}: LightStreamSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const materialsRef = useRef<THREE.ShaderMaterial[]>([]);

  const ribbons = useMemo(() => {
    const configs = [
      { radius: 0.22, spreadY: 1.5, zBias: -0.6, speed: 1.15, phase: 0.0, colA: primary, colB: secondary },
      { radius: 0.14, spreadY: 0.9, zBias: -1.4, speed: 1.45, phase: 1.4, colA: secondary, colB: tertiary },
      { radius: 0.18, spreadY: -1.2, zBias: -0.2, speed: 0.95, phase: 2.7, colA: primary, colB: tertiary },
      { radius: 0.11, spreadY: 2.1, zBias: -2.2, speed: 1.75, phase: 4.1, colA: primary, colB: secondary },
      { radius: 0.15, spreadY: -2.0, zBias: -1.8, speed: 1.3, phase: 5.2, colA: secondary, colB: primary },
      { radius: 0.09, spreadY: 0.2, zBias: -2.8, speed: 2.0, phase: 0.8, colA: tertiary, colB: primary },
    ];

    return configs.map((cfg, idx) => {
      const points: THREE.Vector3[] = [];
      const steps = 14;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = (u - 0.5) * 18;
        const wave = Math.sin(u * Math.PI * 2.2 + idx * 0.85) * 1.45;
        const sweep = Math.cos(u * Math.PI * 1.4 + cfg.phase) * 0.9;
        const y = cfg.spreadY * Math.sin(u * Math.PI) + wave * 0.55;
        const z = cfg.zBias + sweep * 1.8 - Math.abs(u - 0.5) * 3.5;
        points.push(new THREE.Vector3(x, y, z));
      }
      const curve = new THREE.CatmullRomCurve3(points);
      const geometry = new THREE.TubeGeometry(curve, 120, cfg.radius, 10, false);

      const material = new THREE.ShaderMaterial({
        vertexShader: LIGHT_STREAM_VERT,
        fragmentShader: LIGHT_STREAM_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uColorA: { value: makeColor(cfg.colA) },
          uColorB: { value: makeColor(cfg.colB) },
          uSpeed: { value: cfg.speed },
          uPhase: { value: cfg.phase },
        },
      });
      return { geometry, material };
    });
  }, [primary, secondary, tertiary]);

  materialsRef.current = ribbons.map((r) => r.material);

  const particles = useMemo(() => {
    const count = Math.max(80, Math.floor(260 * particleScale));
    const positions = new Float32Array(count * 3);
    const targetA = new Float32Array(count * 3);
    const targetB = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const seeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 16;
      const rad = 2.2 + ((i * 73) % 100) / 18;
      const x = Math.cos(angle) * rad * 1.35;
      const y = (((i * 37) % 100) / 100 - 0.5) * 6.5;
      const z = -1.2 - (((i * 53) % 100) / 100) * 9.0;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      targetA[i * 3] = x * 0.85;
      targetA[i * 3 + 1] = y + Math.sin(angle) * 0.8;
      targetA[i * 3 + 2] = z - 0.8;

      targetB[i * 3] = x * 1.1;
      targetB[i * 3 + 1] = y * 0.7;
      targetB[i * 3 + 2] = z;

      scales[i] = 0.55 + ((i * 19) % 100) / 130;
      seeds[i] = ((i * 29) % 100) / 100;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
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

    return { geo, mat };
  }, [particleScale, primary, secondary]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    for (const mat of materialsRef.current) {
      mat.uniforms.uTime.value = t;
    }

    particles.mat.uniforms.uTime.value = t;
    particles.mat.uniforms.uMorph.value = scrollProgress.current;
    particles.mat.uniforms.uPointer.value.set(pointer.current.x, pointer.current.y);
    particles.mat.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 1.75);

    if (groupRef.current) {
      const targetRotY = pointer.current.x * 0.14 + scrollProgress.current * 0.35;
      const targetRotX = -pointer.current.y * 0.08;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(1, dt * 3.5);
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * Math.min(1, dt * 3.5);
    }
  });

  return (
    <group ref={groupRef}>
      {ribbons.map((r, i) => (
        <mesh key={i} geometry={r.geometry} material={r.material} />
      ))}

      <mesh position={[0, 0, -3.5]} rotation={[0.2, 0.4, 0]}>
        <torusGeometry args={[3.4, 0.035, 16, 96]} />
        <meshStandardMaterial
          color={primary}
          emissive={secondary}
          emissiveIntensity={0.45}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      <points geometry={particles.geo} material={particles.mat} />
    </group>
  );
}
