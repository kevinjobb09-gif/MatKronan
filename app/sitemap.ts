import type { MetadataRoute } from "next";
import { ALLA_RECEPT } from "@/lib/recept/index";

// Nya sidor läggs till här. Min vecka och Handla är personliga och står inte med.
export default function sitemap(): MetadataRoute.Sitemap {
  const bas = "https://matkronan.se";
  return [
    { url: `${bas}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${bas}/testa`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${bas}/recept`, changeFrequency: "weekly", priority: 0.9 },
    ...ALLA_RECEPT.filter((r) => r.status !== "utkast").map((r) => ({
      url: `${bas}/recept/${r.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${bas}/app`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${bas}/community`, changeFrequency: "monthly", priority: 0.2 },
    { url: `${bas}/integritet`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
