import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dashmesh Milk Store | ਦਸ਼ਮੇਸ਼ ਮਿਲਕ ਸਟੋਰ",
    short_name: "Dashmesh Milk",
    description:
      "Mobile-first Dairy Management & 10-Day Milk Billing App in Punjabi and English",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#F6F8F7",
    theme_color: "#0D6E4E",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
