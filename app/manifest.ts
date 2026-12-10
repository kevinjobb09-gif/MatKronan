import type { MetadataRoute } from "next";

// Gör att sajten kan läggas på hemskärmen och öppnas som en app.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MatKronan",
    short_name: "MatKronan",
    description: "Recept och inköpslista efter din matbudget.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf9",
    theme_color: "#14532d",
    lang: "sv",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
