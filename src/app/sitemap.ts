import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://matrya.cl", priority: 1 },
    { url: "https://matrya.cl/privacidad", priority: 0.3 },
  ];
}
