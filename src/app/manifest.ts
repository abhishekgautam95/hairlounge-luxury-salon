import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HAIRLOUNGE — THE LUXURY SALON",
    short_name: "HAIRLOUNGE",
    description:
      "Bespoke dimensional balayage, architectural precision cuts, restorative hair rituals, and private bridal couture.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0F17",
    theme_color: "#0B0F17",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
