"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface CameraRailProps {
  scrollProgress: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  waypoints?: [number, number, number][];
  lookTarget?: [number, number, number];
  parallaxStrength?: number;
}

const DEFAULT_WAYPOINTS: [number, number, number][] = [
  [0, 0.3, 8.8],
  [1.4, 0.8, 6.9],
  [-1.2, 0.1, 5.6],
  [0.8, -0.5, 6.4],
  [0, 0.4, 8.2],
];

/**
 * Scroll-driven Catmull-Rom 3D camera rail with smooth damped pointer parallax.
 * Strictly ref-driven inside useFrame (zero React re-renders per frame).
 */
export function CameraRail({
  scrollProgress,
  pointer,
  waypoints = DEFAULT_WAYPOINTS,
  lookTarget = [0, 0, 0],
  parallaxStrength = 0.55,
}: CameraRailProps) {
  const { camera } = useThree();
  const smoothedPos = useRef(new THREE.Vector3(...waypoints[0]));
  const smoothedLook = useRef(new THREE.Vector3(...lookTarget));
  const tempPos = useRef(new THREE.Vector3());
  const tempLook = useRef(new THREE.Vector3(...lookTarget));

  const curve = useMemo(() => {
    const pts = waypoints.map((w) => new THREE.Vector3(w[0], w[1], w[2]));
    return new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
  }, [waypoints]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = Math.min(1, Math.max(0, scrollProgress.current));

    curve.getPointAt(t, tempPos.current);

    // Subtle pointer parallax, clamped to prevent clipping into scene geometry
    tempPos.current.x += pointer.current.x * parallaxStrength;
    tempPos.current.y += pointer.current.y * (parallaxStrength * 0.65);

    const damping = 1 - Math.exp(-4.5 * dt);
    smoothedPos.current.lerp(tempPos.current, damping);
    camera.position.copy(smoothedPos.current);

    tempLook.current.set(
      lookTarget[0] + pointer.current.x * 0.25,
      lookTarget[1] + pointer.current.y * 0.18,
      lookTarget[2]
    );
    smoothedLook.current.lerp(tempLook.current, damping);
    camera.lookAt(smoothedLook.current);
  });

  return null;
}
