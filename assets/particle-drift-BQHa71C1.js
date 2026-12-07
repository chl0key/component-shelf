var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/particle-drift.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the page's canvas script runs natively in a React host (no iframe, no Tailwind, gsap or iconify CDN scripts) that pauses off screen or in a hidden tab and cleans up on unmount; mode and speed props replace the upstream iframe controls.
// Adapted for Chloe's component shelf: the original HTML study runs in a sandboxed iframe (srcDoc) inside a small React host, modelled on ThreeUI's SparkBadge loader, that mounts it only while on screen.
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
import { createParticleDriftRenderer } from "./particleDriftRenderer";

export type ParticleDriftProps = {
  /** Dark or light paper. */
  mode?: "dark" | "light";
  /** Animation speed multiplier, 0 to 3. */
  speed?: number;
  className?: string;
};

const BACKGROUND = { dark: "#030509", light: "#eef1f6" } as const;

/* Draws only while on screen and while the tab is visible; reduced motion gets one still frame. */
export function ParticleDrift({ mode = "dark", speed = 1, className = "" }: ParticleDriftProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const speedRef = useRef(speed);
  speedRef.current = Math.min(3, Math.max(0, speed));
  const resolvedMode = mode === "light" ? "light" : "dark";

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;
    const renderer = createParticleDriftRenderer(canvas, { mode: resolvedMode, getSpeed: () => speedRef.current });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = true;
    let last = performance.now();
    let virtual = 0;
    const tick = (now: number) => {
      virtual += (now - last) * speedRef.current;
      last = now;
      renderer.frame(virtual);
      frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (reduced || frame || !visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    const resize = () => {
      const bounds = host.getBoundingClientRect();
      renderer.resize(bounds.width, bounds.height);
      if (reduced || !frame) renderer.frame(virtual);
    };
    const resizeObserver = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) start();
      else stop();
    });
    const onVisibility = () => (document.hidden ? stop() : start());
    const onMove = (event: PointerEvent) => { const bounds = host.getBoundingClientRect(); renderer.pointer(event.clientX - bounds.left, event.clientY - bounds.top); };
    const onLeave = () => renderer.pointer(-1000, -1000);
    host.addEventListener("pointermove", onMove); host.addEventListener("pointerleave", onLeave);
    resizeObserver.observe(host);
    intersection.observe(host);
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    start();
    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility); host.removeEventListener("pointermove", onMove); host.removeEventListener("pointerleave", onLeave);
      renderer.dispose();
    };
  }, [resolvedMode]);

  return (
    <div
      ref={hostRef}
      className={cn("relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden", className)}
      style={{ background: BACKGROUND[resolvedMode] }}
      role="img"
      aria-label="Drifting code characters and rising blue beams"
    >
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
`;export{e as default};