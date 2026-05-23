import type { NextConfig } from "next";

const remoteHosts = [
  "images.unsplash.com",
  "www.spafoni.com",
  "grpstat.com",
  "spa.tr",
  "cdn.spa.tr",
  "dynamic-media-cdn.tripadvisor.com",
  "www.grenspa.com",
  "www.wayspa.com",
  "www.aquasana.co.uk",
  "www.gypsophilamarine.com",
  "assets.hyatt.com",
  "www.wellbornhotel.com",
  "livewellhealthandphysiotherapy.com",
  "wyndhamafyonkarahisar.hotels-tr.com",
  "cdn2.enuygun.com",
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: remoteHosts.map((hostname) => ({
      protocol: "https" as const,
      hostname,
      pathname: "/**",
    })),
  },
};

export default nextConfig;
