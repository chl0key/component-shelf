var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/woven-cloth/WovenCloth.tsx), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the four cloth variants run natively on the npm three package (no iframe, no CDN three); the Woven Cloth variant drops its remote photo backdrop and keeps only the cloth, its vignette and ThreeUI's wordmark swap; pauses off screen and disposes on unmount.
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

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { createAtelierCloth, createIridescentCloth, createWashiCloth, createWovenCloth } from "./wovenClothRenderer";

export const WOVEN_CLOTH_VARIANTS = ["woven-cloth", "iridescent", "atelier", "washi"] as const;
export type WovenClothVariant = (typeof WOVEN_CLOTH_VARIANTS)[number];

export type WovenClothProps = { variant?: WovenClothVariant; className?: string };

type ClothRuntime = { resize: () => void; setActive: (on: boolean) => void; dispose: () => void };
type ClothFactory = (host: HTMLElement, canvas: HTMLCanvasElement) => ClothRuntime;

/* Each variant brings its own backdrop and the vignette its page laid over the cloth. */
const VARIANTS: Record<WovenClothVariant, { create: ClothFactory; background: string; vignette: string; label: string }> = {
  "woven-cloth": {
    create: createWovenCloth as ClothFactory,
    background: "radial-gradient(120% 100% at 50% 30%, #2a1113 0%, #1a0a0c 55%, #0f0607 100%)",
    vignette: "radial-gradient(90% 80% at 50% 46%, transparent 55%, rgba(10,5,6,.72) 100%)",
    label: "A woven cloth banner printed with the words Woven Cloth, rippling in a breeze",
  },
  iridescent: {
    create: createIridescentCloth as ClothFactory,
    background: "#05060d",
    vignette: "radial-gradient(78% 70% at 50% 44%, transparent 46%, rgba(3,4,10,.78) 100%)",
    label: "An iridescent silk cloth rippling in a breeze",
  },
  atelier: {
    create: createAtelierCloth as ClothFactory,
    background: "#12100d",
    vignette: "radial-gradient(84% 76% at 46% 42%, transparent 50%, rgba(14,12,10,.72) 100%)",
    label: "A tailored atelier flag rippling in a breeze",
  },
  washi: {
    create: createWashiCloth as ClothFactory,
    background: "#0d0a07",
    vignette: "radial-gradient(80% 74% at 50% 44%, transparent 46%, rgba(10,7,5,.80) 100%)",
    label: "A washi paper noren curtain swaying in a breeze",
  },
};

export function WovenCloth({ variant = "woven-cloth", className = "" }: WovenClothProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const definition = VARIANTS[variant] ?? VARIANTS["woven-cloth"];

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;
    let runtime: ClothRuntime;
    try {
      runtime = definition.create(host, canvas);
    } catch (error) {
      console.error(error);
      return undefined;
    }
    let onScreen = true;
    const sync = () => runtime.setActive(onScreen && !document.hidden);
    const resizeObserver = new ResizeObserver(() => runtime.resize());
    const intersectionObserver = new IntersectionObserver(([entry]) => { onScreen = entry?.isIntersecting ?? true; sync(); });
    resizeObserver.observe(host);
    intersectionObserver.observe(host);
    document.addEventListener("visibilitychange", sync);
    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", sync);
      runtime.dispose();
    };
  }, [definition]);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={definition.label}
      data-variant={variant}
      className={cn("relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden", className)}
      style={{ background: definition.background }}
    >
      <canvas key={variant} ref={canvasRef} className="absolute inset-0 block h-full w-full" />
      <div className="pointer-events-none absolute inset-0" style={{ background: definition.vignette }} />
    </div>
  );
}
`;export{e as default};