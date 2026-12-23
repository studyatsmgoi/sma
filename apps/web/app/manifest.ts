import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sankat Mochan Academy",
    short_name: "SMA",
    description:
      "Sankat Mochan Academy in Kariya Bajhana, Kurebhar, Sultanpur, Uttar Pradesh.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#171717",
    categories: ["education"],
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  }
}
