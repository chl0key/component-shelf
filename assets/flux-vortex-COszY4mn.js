var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/flux-vortex.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the vortex and bloom run natively in a canvas on the npm three package and its EffectComposer addons instead of a sandboxed iframe of the whole page (CDN Tailwind, gsap, unpkg three 0.160); size and density props from ThreeUI's isolated version; pointer reads the host; loader intro dropped; pauses off screen.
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
import { createFluxVortexRenderer } from "./fluxVortexRenderer";

export type FluxVortexProps = { className?: string; size?: number; density?: number };

/* Draws only while the box is on screen and the tab is visible; unmounting
   cancels the frame loop and frees the WebGL context. */
export function FluxVortex({ className = "", size = 1, density = 1 }: FluxVortexProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current, canvas = canvasRef.current;
    if (!host || !canvas) return undefined;
    const renderer = createFluxVortexRenderer(canvas, { size, density });
    let frame = 0, visible = true;
    const tick = () => { renderer.render(); frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0; };
    const start = () => { if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick); };
    const stop = () => { if (frame) cancelAnimationFrame(frame); frame = 0; };
    const resize = () => { const bounds = host.getBoundingClientRect(); renderer.resize(Math.max(1, bounds.width), Math.max(1, bounds.height)); renderer.render(); };
    const resizeObserver = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry?.isIntersecting ?? true; if (visible) start(); else stop(); });
    const onVisibility = () => (document.hidden ? stop() : start());
    const onPointer = (event: PointerEvent) => { const bounds = host.getBoundingClientRect(); renderer.pointer((event.clientX - bounds.left) / Math.max(1, bounds.width), (event.clientY - bounds.top) / Math.max(1, bounds.height)); };
    host.addEventListener("pointermove", onPointer);
    resizeObserver.observe(host);
    intersection.observe(host);
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    start();
    return () => { stop(); resizeObserver.disconnect(); intersection.disconnect(); document.removeEventListener("visibilitychange", onVisibility); host.removeEventListener("pointermove", onPointer); renderer.dispose(); };
  }, [size, density]);

  return (
    <div ref={hostRef} className={cn("relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#050505]", className)}>
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" aria-hidden="true" />
    </div>
  );
}
`;export{e as default};