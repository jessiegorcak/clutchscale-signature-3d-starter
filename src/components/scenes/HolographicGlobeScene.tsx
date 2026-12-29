"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { HOLOGRAPHIC_VERT, HOLOGRAPHIC_FRAG, makeColor } from "./shaders";

interface HolographicGlobeSceneProps {
  primary: string;
  secondary: string;
  tertiary: string;
  scrollProgress: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

export function HolographicGlobeScene({
  primary,
  secondary,
  tertiary,
  scrollProgress,
  pointer,
}: HolographicGlobeSceneProps) {
  const globeRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Group>(null);

  const holoMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: HOLOGRAPHIC_VERT,
        fragmentShader: HOLOGRAPHIC_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.FrontSide,
        uniforms: {
          uTime: { value: 0 },
          uColorPrimary: { value: makeColor(primary) },
          uColorSecondary: { value: makeColor(secondary) },
          uOpacity: { value: 0.8 },
        },
      }),
    [primary, secondary]
  );

  const nodes = useMemo(() => {
    const pts: [number, number, number][] = [];
    const count = 18;
    const radius = 2.36;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      pts.push([
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta),
      ]);
    }
    return pts;
  }, []);

  const arcs = useMemo(() => {
    const pairs: [number, number][] = [
      [0, 5],
      [2, 9],
      [4, 12],
      [7, 15],
      [3, 14],
    ];
    return pairs.map(([a, b]) => {
      const vA = new THREE.Vector3(...nodes[a]);
      const vB = new THREE.Vector3(...nodes[b]);
      const mid = vA.clone().add(vB).multiplyScalar(0.5).normalize().multiplyScalar(3.15);
      const curve = new THREE.QuadraticBezierCurve3(vA, mid, vB);
      return new THREE.TubeGeometry(curve, 48, 0.014, 8, false);
    });
  }, [nodes]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    holoMat.uniforms.uTime.value = t;

    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.14 + scrollProgress.current * 1.1 + pointer.current.x * 0.25;
      const targetX = 0.22 - pointer.current.y * 0.14;
      globeRef.current.rotation.x += (targetX - globeRef.current.rotation.x) * Math.min(1, dt * 3.5);
    }
    if (orbitRef.current) {
      orbitRef.current.rotation.z = -t * 0.12;
      orbitRef.current.rotation.y = t * 0.09;
    }
  });

  return (
    <group position={[0.4, 0, -1.4]}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 5]} intensity={1.1} color={primary} />
      <directionalLight position={[-5, -3, 4]} intensity={0.75} color={secondary} />

      <group ref={globeRef}>
        <mesh material={holoMat}>
          <sphereGeometry args={[2.28, 48, 48]} />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[2.33, 3]} />
          <meshBasicMaterial color={primary} wireframe transparent opacity={0.18} />
        </mesh>

        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? primary : secondary}
              emissive={idx % 2 === 0 ? primary : tertiary}
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}

        {arcs.map((geo, idx) => (
          <mesh key={idx} geometry={geo}>
            <meshBasicMaterial color={idx % 2 === 0 ? primary : secondary} transparent opacity={0.52} />
          </mesh>
        ))}
      </group>

      <group ref={orbitRef}>
        <mesh rotation={[1.25, 0.2, 0]}>
          <torusGeometry args={[3.15, 0.015, 12, 100]} />
          <meshBasicMaterial color={primary} transparent opacity={0.35} />
        </mesh>
        <mesh rotation={[0.7, -0.6, 0]}>
          <torusGeometry args={[3.55, 0.012, 12, 100]} />
          <meshBasicMaterial color={secondary} transparent opacity={0.28} />
        </mesh>
      </group>
    </group>
  );
}
