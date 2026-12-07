var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/ignition-terminal.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: ported from the standalone HTML to a native React component (no iframe); the button's Tailwind classes are written as JSX, both raw-WebGL shaders are unchanged, the GSAP intro, page copy and CDN scripts are dropped as in ThreeUI's isolated view, and the field pauses off screen.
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
import { createIgnitionButtonRenderer } from "./ignitionButtonRenderer";

export type IgnitionButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  /** Text on the button. */
  label?: string;
  /** Page colour behind the button. The source is light; the other mode inverts the ambient field, as ThreeUI does. */
  mode?: "dark" | "light";
  /** Class for the full-size stage around the button. */
  className?: string;
};

const INVERT = "invert(1) hue-rotate(180deg) saturate(.92) brightness(1.02)";

export function IgnitionButton({ label = "LAUNCH", mode = "dark", className, ...buttonProps }: IgnitionButtonProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  /* One loop drives both shaders. It stops while the stage is off screen or the
     tab is hidden, and everything (listeners, GL contexts) is released on unmount. */
  useEffect(() => {
    const host = hostRef.current, background = backgroundRef.current, surface = surfaceRef.current, button = buttonRef.current;
    if (!host || !background || !surface || !button) return undefined;
    const renderer = createIgnitionButtonRenderer(background, surface, button);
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
      style={{ background: mode === "light" ? "#f0ede7" : "#121316", fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif" }}
    >
      <div ref={backgroundRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={{ filter: mode !== "light" ? INVERT : undefined }} />
      <button
        ref={buttonRef}
        type="button"
        className="group relative z-[2] block h-[78px] w-[264px] flex-none cursor-pointer rounded-[24px] border-0 bg-[linear-gradient(180deg,#3c3f46_0%,#15171b_55%,#2a2d33_100%)] p-[7px] shadow-[0_26px_52px_rgba(15,12,10,.35),0_3px_10px_rgba(0,0,0,.35),inset_0_1px_0_rgba(255,255,255,.14)] outline-none transition-all duration-300 ease-[cubic-bezier(.34,1.4,.5,1)] hover:-translate-y-[2px] hover:shadow-[0_32px_64px_rgba(160,60,12,.3),0_4px_12px_rgba(0,0,0,.4),inset_0_1px_0_rgba(255,255,255,.16)] focus-visible:outline-2 focus-visible:outline-offset-[5px] focus-visible:outline-[#d43d17] active:translate-y-[1px] active:scale-[0.985]"
        {...buttonProps}
      >
        <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[17px] bg-[#06050a] shadow-[inset_0_2px_8px_rgba(0,0,0,.9)]">
          <span ref={surfaceRef} aria-hidden="true" className="absolute inset-0" />
          <span className="pointer-events-none relative z-10 text-sm font-medium tracking-[0.34em] indent-[0.34em] text-[#fdf6ee]" style={{ textShadow: "0 0 14px rgba(255, 170, 100, .55), 0 1px 6px rgba(0, 0, 0, .9)" }}>
            {label}
          </span>
        </span>
      </button>
    </div>
  );
}
`;export{e as default};