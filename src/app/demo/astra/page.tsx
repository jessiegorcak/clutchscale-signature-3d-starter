import type { Metadata } from "next";
import { BRAND_THEMES } from "@/config/themes";
import { DemoExperienceShell } from "@/components/sections/DemoExperienceShell";

export default function AstraDemoPage() {
  return <DemoExperienceShell theme={BRAND_THEMES.astra} />;
}
