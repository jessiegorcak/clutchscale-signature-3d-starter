"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ArrowUpRight } from "lucide-react";
import type { BrandTheme, CaseStudyItem } from "@/config/themes";
import { CARD_DISTORT_VERT, CARD_DISTORT_FRAG, makeColor } from "@/components/scenes/shaders";

function WebGLHoverSurface({
  palette,
  enabled,
}: {
  palette: [string, string, string];
  enabled: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: "default",
      });
    } catch {
      return;
    }

    const width = Math.max(240, container.clientWidth);
    const height = Math.max(160, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const material = new THREE.ShaderMaterial({
      vertexShader: CARD_DISTORT_VERT,
      fragmentShader: CARD_DISTORT_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uHover: { value: 0 },
        uPointer: { value: new THREE.Vector2(0.5, 0.5) },
        uColor1: { value: makeColor(palette[0]) },
        uColor2: { value: makeColor(palette[1]) },
        uColorBg: { value: makeColor(palette[2]) },
      },
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    let hoverTarget = 0;
    const pointer = { x: 0.5, y: 0.5 };
    let rafId = 0;
    const start = performance.now();

    const onEnter = () => {
      hoverTarget = 1;
    };
    const onLeave = () => {
      hoverTarget = 0;
    };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / Math.max(1, rect.width);
      pointer.y = 1 - (e.clientY - rect.top) / Math.max(1, rect.height);
    };

    container.addEventListener("pointerenter", onEnter);
    container.addEventListener("pointerleave", onLeave);
    container.addEventListener("pointermove", onMove, { passive: true });

    const render = () => {
      material.uniforms.uTime.value = (performance.now() - start) * 0.001;
      material.uniforms.uHover.value += (hoverTarget - material.uniforms.uHover.value) * 0.12;
      material.uniforms.uPointer.value.lerp(new THREE.Vector2(pointer.x, pointer.y), 0.18);
      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointerenter", onEnter);
      container.removeEventListener("pointerleave", onLeave);
      container.removeEventListener("pointermove", onMove);
      quad.geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [enabled, palette]);

  return (
    <div
      ref={containerRef}
      className="relative h-44 w-full overflow-hidden rounded-xl"
      style={{
        background:
          "radial-gradient(circle at 30% 30%, " +
          palette[0] +
          "55, transparent 58%), radial-gradient(circle at 80% 75%, " +
          palette[1] +
          "44, transparent 55%), " +
          palette[2],
      }}
    />
  );
}

interface CaseStudyCardsProps {
  theme: BrandTheme;
  enableWebGL: boolean;
}

export function CaseStudyCards({ theme, enableWebGL }: CaseStudyCardsProps) {
  const { caseStudies, colors } = theme;

  return (
    <section id="work" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: colors.accent }}>
            Selected Proof
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: colors.text }}>
            Case Studies with WebGL Hover Distortion
          </h2>
        </div>
        <p className="max-w-sm text-sm" style={{ color: colors.textMuted }}>
          Move your pointer across any visual surface to trigger the custom GLSL ripple and chromatic shift shader.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {caseStudies.map((cs: CaseStudyItem) => (
          <article
            key={cs.id}
            data-interactive="true"
            className="group flex flex-col justify-between rounded-2xl border p-4 backdrop-blur-xl transition duration-300 hover:-translate-y-1"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <div>
              <div className="relative">
                <WebGLHoverSurface palette={cs.palette} enabled={enableWebGL} />
                <span
                  className="pointer-events-none absolute right-3 top-3 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold backdrop-blur-md"
                  style={{
                    backgroundColor: "rgba(5, 8, 12, 0.78)",
                    color: colors.accent,
                    border: "1px solid " + colors.border,
                  }}
                >
                  {cs.result}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[11px]">
                <span style={{ color: colors.accent }}>{cs.client}</span>
                <span style={{ color: colors.textMuted }}>{cs.sector}</span>
              </div>

              <h3 className="mt-2 font-display text-lg font-semibold leading-snug" style={{ color: colors.text }}>
                {cs.title}
              </h3>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3" style={{ borderColor: colors.border }}>
              <div className="flex flex-wrap gap-1.5">
                {cs.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md px-2 py-0.5 font-mono text-[10px]"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.05)",
                      color: colors.textMuted,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: colors.accent }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
