var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/brand-orbs/BrandOrbs.tsx), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the orb engine runs in a sandboxed iframe (srcDoc) built the same way as ThreeUI's, inside a small React host that mounts it only while on screen; the speed and auto-mode controls are dropped.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import engine from "./brandOrbEngine";

export const BRAND_ORB_VARIANTS = ["claude", "openai", "codex", "cursor", "gemini", "figma", "framer", "react", "swift", "designcode", "aura", "dreamcut", "ui", "ux", "css", "ios", "neuform", "github", "x", "instagram", "threads", "linkedin", "email"] as const;
export type BrandOrbVariant = (typeof BRAND_ORB_VARIANTS)[number];
export type BrandOrbSize = "small" | "medium";
export type BrandOrbsProps = { variant?: BrandOrbVariant; size?: BrandOrbSize; mode?: "dark" | "light"; className?: string };

const SIZE_PIXELS: Record<BrandOrbSize, number> = { small: 20, medium: 56 };

function buildDocument(variant: BrandOrbVariant, size: BrandOrbSize, mode: "dark" | "light") {
  const background = mode === "light" ? "#dad7cc" : "#050608";
  const filter = mode === "light" ? "invert(1) hue-rotate(180deg) contrast(1.04) saturate(.92)" : "none";
  const px = SIZE_PIXELS[size];
  return \`<!doctype html>
<html lang="en" data-theme="\${mode}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
html, body { width: 100%; height: 100%; margin: 0; overflow: hidden; background: \${background}; }
body { display: grid; place-items: center; }
canvas { display: block; width: \${px}px; height: \${px}px; filter: \${filter}; }
</style>
</head>
<body>
<canvas data-mode=\${JSON.stringify(variant)} data-size="\${px}" aria-hidden="true"></canvas>
<script>\${engine}<\\/script>
</body>
</html>\`;
}

/* The orb runs only while its box is on screen and the tab is visible;
   leaving either unmounts the iframe, which stops its animation loop. */
export function BrandOrbs({ variant = "claude", size = "medium", mode = "dark", className = "" }: BrandOrbsProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const intersectsRef = useRef(true);
  const [mounted, setMounted] = useState(true);
  const [ready, setReady] = useState(false);
  const safeVariant = BRAND_ORB_VARIANTS.includes(variant) ? variant : "claude";
  const source = useMemo(() => buildDocument(safeVariant, size === "small" ? "small" : "medium", mode === "light" ? "light" : "dark"), [safeVariant, size, mode]);
  const background = mode === "light" ? "#dad7cc" : "#050608";

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const sync = () => setMounted(intersectsRef.current && document.visibilityState !== "hidden");
    const observer = new IntersectionObserver(([entry]) => { intersectsRef.current = entry.isIntersecting; sync(); }, { rootMargin: "80px" });
    observer.observe(host);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, []);

  useEffect(() => { if (!mounted) setReady(false); }, [mounted, source]);

  return (
    <div ref={hostRef} className={cn("relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden", className)} style={{ background }} data-state={!mounted ? "paused" : ready ? "ready" : "loading"}>
      {mounted ? (
        <iframe
          className={cn("absolute inset-0 block h-full w-full border-0 opacity-0 transition-opacity duration-[180ms] ease-out", ready && "opacity-100")}
          style={{ background }}
          title={\`\${safeVariant} brand orb\`}
          srcDoc={source}
          sandbox="allow-scripts"
          loading="eager"
          onLoad={() => setReady(true)}
        />
      ) : null}
    </div>
  );
}
`;export{e as default};