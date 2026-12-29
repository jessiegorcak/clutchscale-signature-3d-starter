import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://signature-3d-kit.up.railway.app";
  const now = new Date();
  return [
    { url: base + "/", lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: base + "/demo/relay", lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/demo/astra", lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: base + "/demo/summit", lastModified: now, changeFrequency: "weekly", priority: 0.9 },
  ];
}
