"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, CheckCircle2, Clock } from "lucide-react";
import type { BrandTheme } from "@/config/themes";

interface WorkflowNodePanelProps {
  theme: BrandTheme;
}

/**
 * Live animated workflow-node panel (inspired by the Relay / textura.eu hero).
 * Visitors can click any node to inspect state or trigger a live simulated run.
 */
export function WorkflowNodePanel({ theme }: WorkflowNodePanelProps) {
  const { workflow, colors } = theme;
  const [selectedId, setSelectedId] = useState(workflow.nodes[0]?.id ?? "");
  const [runs, setRuns] = useState(workflow.runs);
  const [pulseCount, setPulseCount] = useState(0);

  const nodeMap = new Map(workflow.nodes.map((n) => [n.id, n]));

  const triggerTestRun = () => {
    const ms = Math.floor(95 + Math.random() * 140);
    const now = new Date();
    const ts = now.toTimeString().slice(0, 8);
    setPulseCount((c) => c + 1);
    setRuns((prev) => [
      { time: ts, name: workflow.headerTitle.toLowerCase(), duration: ms + " ms", ok: true },
      ...prev.slice(0, 2),
    ]);
  };

  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-4 shadow-2xl backdrop-blur-xl sm:p-5"
      style={{
        backgroundColor: "rgba(6, 11, 10, 0.84)",
        borderColor: colors.border,
        boxShadow: "0 24px 70px -20px rgba(0,0,0,0.75), 0 0 0 1px " + colors.border,
      }}
    >
      {/* Top telemetry bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-[11px]"
        style={{ borderColor: colors.border }}
      >
        <div className="flex items-center gap-3">
          <span className="font-semibold" style={{ color: colors.text }}>
            {workflow.headerTitle}
          </span>
          <span style={{ color: colors.textMuted }}>{workflow.headerMeta}</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: colors.accent + "1f",
              color: colors.accent,
            }}
          >
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full"
              style={{ backgroundColor: colors.accent }}
            />
            {workflow.statusLabel}
          </span>
          <button
            type="button"
            onClick={triggerTestRun}
            className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-medium transition hover:bg-white/10"
            style={{ borderColor: colors.border, color: colors.text }}
          >
            <Play className="h-2.5 w-2.5" />
            Test run
          </button>
        </div>
      </div>

      {/* Interactive Node Graph Canvas */}
      <div className="relative mt-3 h-[220px] w-full overflow-hidden rounded-xl border sm:h-[250px]" style={{ borderColor: colors.border, backgroundColor: "rgba(3, 6, 8, 0.72)" }}>
        {/* Subtle blueprint grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(" + colors.accent + " 0.75px, transparent 0.75px)",
            backgroundSize: "18px 18px",
          }}
        />

        {/* Animated SVG Bezier Edges */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {workflow.edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const midX = (from.x + to.x) / 2;
            const d =
              "M " +
              from.x +
              " " +
              from.y +
              " C " +
              midX +
              " " +
              from.y +
              ", " +
              midX +
              " " +
              to.y +
              ", " +
              to.x +
              " " +
              to.y;

            return (
              <g key={edge.from + "-" + edge.to + "-" + pulseCount}>
                <path
                  d={d}
                  fill="none"
                  stroke={idx % 2 === 0 ? colors.accent : colors.accentSecondary}
                  strokeOpacity={0.34}
                  strokeWidth={0.55}
                />
                <motion.path
                  d={d}
                  fill="none"
                  stroke={idx % 2 === 0 ? colors.accent : colors.accentSecondary}
                  strokeWidth={0.85}
                  strokeDasharray="8 24"
                  initial={{ strokeDashoffset: 32 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{
                    duration: 2.2 + idx * 0.35,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </g>
            );
          })}
        </svg>

        {/* Nodes */}
        {workflow.nodes.map((node) => {
          const isSelected = selectedId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-2.5 py-2 text-left transition duration-200 hover:scale-[1.03] sm:px-3"
              style={{
                left: Math.max(19, Math.min(81, node.x)) + "%",
                top: node.y + "%",
                backgroundColor: isSelected ? "rgba(18, 28, 26, 0.96)" : "rgba(10, 15, 18, 0.92)",
                borderColor: isSelected ? colors.accent : colors.border,
                boxShadow: isSelected ? "0 0 22px " + colors.glow : "0 8px 20px rgba(0,0,0,0.45)",
                minWidth: "92px",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold leading-tight sm:text-xs" style={{ color: colors.text }}>
                  {node.title}
                </span>
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{
                    backgroundColor:
                      node.status === "waiting" ? colors.accent : colors.accentSecondary,
                  }}
                />
              </div>
              <div className="mt-0.5 font-mono text-[10px]" style={{ color: colors.textMuted }}>
                {node.subtitle}
              </div>
              {node.metric && (
                <div className="mt-1 font-mono text-[10px]" style={{ color: colors.accent }}>
                  {node.metric}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Last runs telemetry log */}
      <div className="mt-3 space-y-1.5 font-mono text-[11px]">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider" style={{ color: colors.textMuted }}>
          <span>last runs</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" /> live telemetry
          </span>
        </div>
        {runs.map((run, idx) => (
          <div
            key={run.time + "-" + idx}
            className="flex items-center justify-between rounded-lg px-2.5 py-1"
            style={{ backgroundColor: "rgba(255,255,255,0.03)" }}
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-3 w-3 shrink-0" style={{ color: colors.accent }} />
              <span style={{ color: colors.textMuted }}>{run.time}</span>
              <span style={{ color: colors.text }}>{run.name}</span>
            </div>
            <span style={{ color: colors.accent }}>{run.duration}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
