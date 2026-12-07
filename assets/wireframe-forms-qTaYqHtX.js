var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/wireframe-forms.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: one rotating form at a time, chosen with a variant prop (the page cards, copy, GSAP, Tailwind and Iconify CDN scripts are dropped); it runs in a React canvas that pauses off screen and scales the form to its box.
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
import { createWireframeFormsRenderer, type WireframeFormsVariant } from "./wireframeFormsRenderer";

export type WireframeFormsProps = { variant?: WireframeFormsVariant; className?: string };
export type { WireframeFormsVariant };

/* The canvas only animates while its box is on screen and the tab is visible. */
export function WireframeForms({ variant = "cube", className = "" }: WireframeFormsProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current, canvas = canvasRef.current;
    if (!host || !canvas) return undefined;
    const renderer = createWireframeFormsRenderer(canvas, variant);
    if (!renderer) return undefined;
    const start = performance.now();
    let frame = 0, visible = true;
    const resize = () => {
      const bounds = host.getBoundingClientRect();
      renderer.resize(bounds.width, bounds.height);
    };
    const tick = (now: number) => {
      renderer.render((now - start) / 1000);
      frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };
    const resume = () => {
      if (visible && !document.hidden && !frame) frame = requestAnimationFrame(tick);
    };
    const resizeObserver = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (!visible && frame) { cancelAnimationFrame(frame); frame = 0; }
      resume();
    });
    resizeObserver.observe(host);
    intersection.observe(host);
    document.addEventListener("visibilitychange", resume);
    resize();
    frame = requestAnimationFrame(tick);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", resume);
      renderer.dispose();
    };
  }, [variant]);

  return (
    <div ref={hostRef} role="img" aria-label="A slowly rotating white wireframe form" className={cn("relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#050505]", className)}>
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
`;export{e as default};