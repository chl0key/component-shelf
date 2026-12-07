var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/nexus-tactile.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: ported from the standalone HTML to a native React component (no iframe); the button's Tailwind classes are written as JSX, the Solar arrow icon is lucide's ArrowRight, both raw-WebGL shaders are unchanged, the GSAP intro, page copy and CDN scripts are dropped as in ThreeUI's isolated view, and the field pauses off screen.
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
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { createTactileButtonRenderer } from "./tactileButtonRenderer";

export type TactileButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  /** Text on the button. */
  label?: string;
  /** Page colour behind the button. The source is dark; the other mode inverts the ambient field, as ThreeUI does. */
  mode?: "dark" | "light";
  /** Class for the full-size stage around the button. */
  className?: string;
};

const INVERT = "invert(1) hue-rotate(180deg) saturate(.92) brightness(1.02)";

export function TactileButton({ label = "SURGE", mode = "dark", className, ...buttonProps }: TactileButtonProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  /* One loop drives both shaders. It stops while the stage is off screen or the
     tab is hidden, and everything (listeners, GL contexts) is released on unmount. */
  useEffect(() => {
    const host = hostRef.current, background = backgroundRef.current, surface = surfaceRef.current, button = buttonRef.current;
    if (!host || !background || !surface || !button) return undefined;
    const renderer = createTactileButtonRenderer(background, surface, button);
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
      style={{ background: mode === "light" ? "#f4f7fb" : "#03090d", fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif" }}
    >
      <div ref={backgroundRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={{ filter: mode !== "dark" ? INVERT : undefined }} />
      <button
        ref={buttonRef}
        type="button"
        className="relative z-[2] flex h-[70px] w-[250px] flex-none cursor-pointer items-center justify-center overflow-hidden rounded-[18px] border-0 bg-[#050b11] p-0 shadow-[0_22px_44px_rgba(4,24,36,0.35),0_3px_9px_rgba(5,10,15,0.4),inset_0_0_0_1px_rgba(255,255,255,0.05)] transition-all duration-300 ease-out hover:-translate-y-[2px] hover:shadow-[0_28px_56px_rgba(6,182,212,0.25),0_4px_11px_rgba(5,10,15,0.45)] focus-visible:outline-2 focus-visible:outline-offset-[5px] focus-visible:outline-[#06b6d4] active:translate-y-[1px] active:scale-[0.985]"
        {...buttonProps}
      >
        <span ref={surfaceRef} aria-hidden="true" className="absolute inset-0" />
        <span className="pointer-events-none relative z-10 flex items-center gap-2 text-sm font-normal tracking-[0.3em] indent-[0.3em] text-[#e0faff] drop-shadow-[0_1px_10px_rgba(0,18,25,0.85)]">
          {label}
          <ArrowRight aria-hidden="true" className="ml-1 size-[18px] opacity-80" strokeWidth={1.5} />
        </span>
      </button>
    </div>
  );
}
`;export{e as default};