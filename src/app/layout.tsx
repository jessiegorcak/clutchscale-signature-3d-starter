import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#05070c",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://signature-3d-kit.up.railway.app"),
  title: {
    default: "Signature 3D Kit · Flagship WebGL & Immersive Web Architecture",
    template: "%s · Signature 3D",
  },
  description:
    "Production-grade 3D immersive website kit and live showcase demos built with Next.js, React Three Fiber, custom GLSL shaders, GSAP ScrollTrigger, and Lenis.",
  openGraph: {
    title: "Signature 3D Kit · Flagship WebGL & Immersive Web Architecture",
    description:
      "60fps scroll-driven 3D camera rails, custom GLSL light streams, holographic materials, and instant-reachability HTML architecture.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Signature 3D Kit",
    description: "Flagship $5k–$60k 3D web experiences engineered for speed, clarity, and conversion.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={inter.variable + " " + spaceGrotesk.variable + " " + jetbrainsMono.variable}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
