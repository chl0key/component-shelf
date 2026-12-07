var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/valence-core.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: ported from the standalone HTML to a native React component (no iframe); the button's Tailwind classes and inline hover handlers are written as JSX classes, both raw-WebGL shaders are unchanged, the GSAP intro, page copy and CDN scripts are dropped as in ThreeUI's isolated view, and the field pauses off screen.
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

import { useEffect, useRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { createInductionButtonRenderer } from "./inductionButtonRenderer";

export type InductionButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  /** Text on the button. */
  label?: string;
  /** Page colour behind the button. The source is dark; the other mode inverts the ambient field, as ThreeUI does. */
  mode?: "dark" | "light";
  /** Class for the full-size stage around the button. */
  className?: string;
};

const INVERT = "invert(1) hue-rotate(180deg) saturate(.92) brightness(1.02)";

export function InductionButton({ label = "VALENCE CORE", mode = "dark", className, ...buttonProps }: InductionButtonProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  /* One loop drives both shaders. It stops while the stage is off screen or the
     tab is hidden, and everything (listeners, GL contexts) is released on unmount. */
  useEffect(() => {
    const host = hostRef.current, background = backgroundRef.current, surface = surfaceRef.current, button = buttonRef.current;
    if (!host || !background || !surface || !button) return undefined;
    const renderer = createInductionButtonRenderer(background, surface, button);
    let frame = 0;
    let visible = true;
    const tick = (now: number) => {
      renderer.frame(now);
      frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (visible && !document.hidden && !frame) frame = requestAnimationFrame(tick);
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (!visible && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      wake();
    });
    const resizeObserver = new ResizeObserver(() => renderer.resize());
    intersection.observe(host);
    resizeObserver.observe(host);
    document.addEventListener("visibilitychange", wake);
    wake();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      intersection.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", wake);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={cn("relative isolate flex h-full w-full min-h-0 min-w-0 items-center justify-center overflow-hidden", className)}
      style={{ background: mode === "light" ? "#f4f7fb" : "#050505", fontFamily: "ui-sans-serif, system-ui, sans-serif" }}
    >
      <div ref={backgroundRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={{ filter: mode !== "dark" ? INVERT : undefined }} />
      <button
        ref={buttonRef}
        type="button"
        className="group relative z-[2] flex h-[96px] w-[280px] flex-none cursor-pointer items-center justify-center rounded-[18px] bg-transparent transition-transform duration-[220ms] ease-[cubic-bezier(.34,1.4,.5,1)] hover:-translate-y-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 active:translate-y-[1px] active:scale-[.99]"
        {...buttonProps}
      >
        <span ref={surfaceRef} aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[18px]" />
        <span className="pointer-events-none relative z-10 text-sm font-medium tracking-[0.3em] indent-[0.3em] text-[#e0f7f8]" style={{ textShadow: "0 0 12px rgba(0, 210, 255, .6), 0 1px 4px rgba(0, 0, 0, .8)" }}>
          {label}
        </span>
      </button>
    </div>
  );
}
`;export{e as default};