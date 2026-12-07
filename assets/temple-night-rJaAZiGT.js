var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/temple-night/TempleNightScene.tsx), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: Tailwind classes instead of the shared community.css rules, cn() for className; otherwise the same host (pauses off screen and in hidden tabs, disposes on unmount).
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

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { createTempleNightRenderer } from "./templeNightRenderer";

export type TempleNightSceneProps = { className?: string };

type TempleRenderer = {
  render: (time: number) => void;
  resize: () => void;
  reducedMotion: boolean;
  setPointer: (x: number, y: number, inside?: boolean) => void;
  dispose: () => void;
};

export function TempleNightScene({ className = "" }: TempleNightSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "unavailable">("loading");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;
    let renderer: TempleRenderer | null = null;
    try {
      renderer = createTempleNightRenderer(canvas) as TempleRenderer | null;
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Unknown renderer error");
      setState("unavailable");
      return undefined;
    }
    if (!renderer) {
      setState("unavailable");
      return undefined;
    }
    const scene = renderer;
    let frame = 0;
    let visible = true;
    let disposed = false;
    let rendered = false;
    const schedule = () => { if (!disposed && visible && !document.hidden && !frame) frame = requestAnimationFrame(render); };
    const render = (time: number) => {
      frame = 0;
      scene.render(time);
      if (!rendered) { rendered = true; setState("ready"); }
      if (!scene.reducedMotion) schedule();
    };
    const resize = () => { scene.resize(); schedule(); };
    const setPointer = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      scene.setPointer(((event.clientX - bounds.left) / Math.max(1, bounds.width)) * 2 - 1, 1 - ((event.clientY - bounds.top) / Math.max(1, bounds.height)) * 2, true);
      schedule();
    };
    const clearPointer = () => { scene.setPointer(0, 0, false); schedule(); };
    const onVisibility = () => { if (document.hidden && frame) { cancelAnimationFrame(frame); frame = 0; } else schedule(); };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (!visible && frame) { cancelAnimationFrame(frame); frame = 0; } else schedule();
    });
    intersectionObserver.observe(host);
    canvas.addEventListener("pointermove", setPointer, { passive: true });
    canvas.addEventListener("pointerenter", setPointer, { passive: true });
    canvas.addEventListener("pointerleave", clearPointer, { passive: true });
    window.addEventListener("blur", clearPointer);
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener("pointermove", setPointer);
      canvas.removeEventListener("pointerenter", setPointer);
      canvas.removeEventListener("pointerleave", clearPointer);
      window.removeEventListener("blur", clearPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      scene.dispose();
    };
  }, []);

  return (
    <div ref={hostRef} className={cn("relative isolate block h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#05070a]", className)} data-state={state}>
      <canvas
        ref={canvasRef}
        className={cn("relative z-[1] block h-full w-full touch-none opacity-0", state === "ready" && "opacity-100")}
        aria-label="Interactive mountain temple world after dark"
      />
      {state === "unavailable" ? (
        <p className="absolute inset-0 m-0 grid place-items-center bg-[#05070a] text-sm text-[#a9b2b7]" role="status">
          WebGL is unavailable: {errorMessage || "unsupported context"}.
        </p>
      ) : null}
    </div>
  );
}
`;export{e as default};