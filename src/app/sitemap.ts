import type { MetadataRoute } from "next";

const BASE_URL = "https://hairloungesalon.com"; // Swap with your live domain

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/booking", priority: 0.95, changeFrequency: "daily" as const },
    { path: "/stylists", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/bridal", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/gallery", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/gift-cards", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
  ];

  const lastModified = new Date();
  return routes.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
