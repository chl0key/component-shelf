var e=`"use client";

// From Radiant (https://github.com/pbakaus/radiant/blob/main/static/navier-stokes.html), MIT. Copyright (c) 2025 Paul Bakaus.
// Adapted for Chloe's component shelf: wrapped as a React component that runs the shader only while it is on screen (./shader.ts holds the original script).
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { runRadiant } from "./radiant-runtime";
import shader from "./shader";

export type RadiantNavierStokesProps = {
  className?: string;
  /** Content laid over the shader. */
  children?: ReactNode;
};

/** Radiant · Navier–Stokes. Fills its container; give it a size. */
export function RadiantNavierStokes({ className, children }: RadiantNavierStokesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setVisible(true);
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !canvasRef.current || !containerRef.current) return;
    return runRadiant(shader, canvasRef.current, containerRef.current);
  }, [visible]);

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden", className)} style={{ background: "#0a0a0a" }}>
      {visible ? <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" /> : null}
      <p className="fallback absolute inset-0 grid place-content-center p-4 text-center text-xs text-white/70" hidden>This fluid simulation needs WebGL 2. Try a browser with hardware acceleration enabled.</p>
      {children ? <div className="relative h-full">{children}</div> : null}
    </div>
  );
}

export default RadiantNavierStokes;
`;export{e as default};