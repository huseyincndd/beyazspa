import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Beyaz Spa — Uşak Masaj Salonu",
    short_name: "Beyaz Spa",
    description: "Uşak masaj salonu ve spa merkezi. Randevu için hemen arayın.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8fc",
    theme_color: "#4b1a89",
    lang: "tr",
  };
}
