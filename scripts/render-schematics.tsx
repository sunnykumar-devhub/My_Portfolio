// Renders the project schematics to static SVG files in public/schematics.
// Run with: npm run schematics  (re-run after editing src/components/work/ProjectVisual.tsx)
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { ProjectVisual, visualKinds } from "../src/components/work/ProjectVisual";

const SANS = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

for (const kind of visualKinds) {
  let svg = renderToStaticMarkup(<ProjectVisual kind={kind} />);
  // Standalone SVGs can't see the page's CSS variables: swap in system font stacks.
  svg = svg
    .replaceAll("var(--font-inter), ui-sans-serif, system-ui", SANS)
    .replaceAll("var(--font-geist-mono), ui-monospace, monospace", MONO)
    .replace(/ class="[^"]*"/, "")
    .replace(/ role="img"/, "")
    .replace(/ aria-label="[^"]*"/, "")
    .replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="710"');
  writeFileSync(join(process.cwd(), "public/schematics", `${kind}.svg`), svg);
  console.log(`public/schematics/${kind}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
}
