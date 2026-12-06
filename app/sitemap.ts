import type { MetadataRoute } from "next";

// Lägg till nya sidor här när de byggs (t.ex. guider).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://matkronan.se/", changeFrequency: "weekly", priority: 1 },
    { url: "https://matkronan.se/integritet", changeFrequency: "yearly", priority: 0.2 },
  ];
}
