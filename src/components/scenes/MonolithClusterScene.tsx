"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { HOLOGRAPHIC_VERT, HOLOGRAPHIC_FRAG, makeColor } from "./shaders";

interface MonolithClusterSceneProps {
  primary: string;
  secondary: string;
  tertiary: string;
  scrollProgress: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

interface MonolithSpec {
  pos: [number, number, number];
  scale: [number, number, number];
  rot: [number, number, number];
  speed: number;
  kind: "glass" | "holo" | "chrome";
}

export function MonolithClusterScene({
  primary,
  secondary,
  tertiary,
  scrollProgress,
  pointer,
}: MonolithClusterSceneProps) {
  const clusterRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const floatRefs = useRef<(THREE.Mesh | null)[]>([]);

  const holoMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: HOLOGRAPHIC_VERT,
        fragmentShader: HOLOGRAPHIC_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uColorPrimary: { value: makeColor(primary) },
          uColorSecondary: { value: makeColor(secondary) },
          uOpacity: { value: 0.78 },
        },
      }),
    [primary, secondary]
  );

  const monoliths = useMemo<MonolithSpec[]>(
    () => [
      { pos: [0, 0.15, -1.2], scale: [1.35, 3.1, 0.55], rot: [0.1, 0.42, 0.05], speed: 0.55, kind: "holo" },
      { pos: [-2.6, 0.7, -2.4], scale: [0.85, 2.2, 0.85], rot: [0.22, -0.5, 0.12], speed: 0.72, kind: "glass" },
      { pos: [2.7, -0.45, -2.0], scale: [0.95, 2.45, 0.65], rot: [-0.14, 0.62, -0.1], speed: 0.64, kind: "glass" },
      { pos: [-1.45, -1.35, -0.6], scale: [0.52, 1.35, 0.52], rot: [0.3, 0.25, -0.2], speed: 0.9, kind: "chrome" },
      { pos: [1.65, 1.45, -1.1], scale: [0.58, 1.5, 0.58], rot: [-0.24, -0.3, 0.18], speed: 0.82, kind: "chrome" },
      { pos: [0.2, -2.1, -3.2], scale: [2.6, 0.35, 1.2], rot: [0.18, 0.2, 0.04], speed: 0.48, kind: "glass" },
      { pos: [-3.9, -0.8, -4.1], scale: [0.75, 2.8, 0.75], rot: [0.1, 0.8, 0.08], speed: 0.6, kind: "holo" },
      { pos: [3.95, 1.0, -3.8], scale: [0.8, 2.6, 0.8], rot: [-0.12, -0.7, -0.06], speed: 0.68, kind: "holo" },
    ],
    []
  );

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    holoMat.uniforms.uTime.value = t;

    if (clusterRef.current) {
      const targetY = pointer.current.x * 0.22 + scrollProgress.current * 0.85;
      const targetX = -pointer.current.y * 0.12;
      clusterRef.current.rotation.y += (targetY - clusterRef.current.rotation.y) * Math.min(1, dt * 3.2);
      clusterRef.current.rotation.x += (targetX - clusterRef.current.rotation.x) * Math.min(1, dt * 3.2);
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.18;
      ringARef.current.rotation.x = 1.15 + Math.sin(t * 0.3) * 0.08;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.14;
      ringBRef.current.rotation.y = 0.6 + Math.cos(t * 0.25) * 0.12;
    }

    floatRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const spec = monoliths[idx];
      mesh.position.y = spec.pos[1] + Math.sin(t * spec.speed + idx * 1.1) * 0.22;
      mesh.rotation.y = spec.rot[1] + t * 0.08 * (idx % 2 === 0 ? 1 : -1);
    });
  });

  return (
    <group ref={clusterRef}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[6, 8, 6]} intensity={1.3} color={primary} />
      <directionalLight position={[-6, -4, 4]} intensity={0.9} color={secondary} />
      <pointLight position={[0, 2, 2]} intensity={1.1} distance={14} color={tertiary} />

      {monoliths.map((m, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            floatRefs.current[idx] = el;
          }}
          position={m.pos}
          rotation={m.rot}
          scale={m.scale}
          material={m.kind === "holo" ? holoMat : undefined}
        >
          <boxGeometry args={[1, 1, 1]} />
          {m.kind === "glass" && (
            <meshPhysicalMaterial
              color="#0d1528"
              emissive={secondary}
              emissiveIntensity={0.14}
              metalness={0.35}
              roughness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.1}
              transparent
              opacity={0.78}
            />
          )}
          {m.kind === "chrome" && (
            <meshStandardMaterial
              color="#141d34"
              emissive={primary}
              emissiveIntensity={0.22}
              metalness={0.92}
              roughness={0.18}
            />
          )}
        </mesh>
      ))}

      <mesh ref={ringARef} position={[0, 0, -1.4]}>
        <torusGeometry args={[2.85, 0.022, 16, 110]} />
        <meshStandardMaterial
          color={primary}
          emissive={primary}
          emissiveIntensity={0.65}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>
      <mesh ref={ringBRef} position={[0, 0, -1.4]}>
        <torusGeometry args={[3.7, 0.016, 12, 110]} />
        <meshStandardMaterial
          color={secondary}
          emissive={secondary}
          emissiveIntensity={0.5}
          metalness={0.7}
          roughness={0.25}
        />
      </mesh>

      <mesh position={[0, 0.15, -1.2]}>
        <octahedronGeometry args={[0.72, 0]} />
        <meshStandardMaterial
          color={tertiary}
          emissive={primary}
          emissiveIntensity={0.45}
          wireframe
        />
      </mesh>
    </group>
  );
}
