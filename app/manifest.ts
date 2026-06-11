import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Little Boris",
    short_name: "Little Boris",
    description: "Tea, chaos and after-stream fun.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4efdf",
    theme_color: "#f4efdf",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
