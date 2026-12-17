import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — Frontend Developer`,
    short_name: site.name,
    start_url: "/",
    display: "browser",
    background_color: "#FAF9F6",
    theme_color: "#FAF9F6",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
