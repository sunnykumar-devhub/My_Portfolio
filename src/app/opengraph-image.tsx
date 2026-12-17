import { renderOg, ogSize } from "@/lib/og";

export const alt = "Sunny Kumar — Frontend Developer specializing in React, Next.js and TypeScript";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Portfolio",
    title: "Building digital experiences that feel effortless.",
    subtitle: "Responsive, scalable web applications with React.js, Next.js and TypeScript.",
  });
}
