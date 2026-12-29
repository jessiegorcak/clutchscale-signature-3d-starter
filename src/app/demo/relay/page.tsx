import type { Metadata } from "next";
import { BRAND_THEMES } from "@/config/themes";
import { DemoExperienceShell } from "@/components/sections/DemoExperienceShell";

export const metadata: Metadata = {
  title: "Relay · Autonomous Workflow & AI Operations",
  description: "The handoffs run themselves. Dark neon 3D light-stream showcase with live workflow-node inspector.",
};

export default function RelayDemoPage() {
  return <DemoExperienceShell theme={BRAND_THEMES.relay} />;
}
