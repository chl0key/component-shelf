var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/shader-buttons/ShaderButtons.tsx), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the default Star Portal is ported from its standalone HTML (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/imaginie-starfield.html) to a native React component (no iframe): both Canvas 2D star layers are unchanged and fill the stage, the holographic link keeps its CSS, the Solar arrow is lucide's ArrowRight, and the page copy, cosmic video and CDN scripts are dropped as in ThreeUI's isolated view. The other ShaderButtons variants render the sibling shelf items through relative imports.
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

import { useEffect, useRef, type MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { IgnitionButton } from "../ignition-button/ignition-button";
import { InductionButton } from "../induction-button/induction-button";
import { PlasmaButton } from "../plasma-button/plasma-button";
import { TactileButton } from "../tactile-button/tactile-button";
import { UploadingButton } from "../uploading-button/uploading-button";
import { createStarPortalRenderer } from "./starPortalRenderer";

export type StarPortalVariant = "star-portal" | "ignition-button" | "induction-button" | "plasma-button" | "tactile-button" | "thinking-button";

export type StarPortalProps = {
  /** Which ShaderButtons treatment to show. Defaults to the star portal itself. */
  variant?: StarPortalVariant;
  /** Text on the star portal link. */
  label?: string;
  /** Where the star portal link goes. "#" keeps it inert, as in the source. */
  href?: string;
  /** Stage colour. The source is dark; light inverts the star layers, as ThreeUI does. */
  mode?: "dark" | "light";
  className?: string;
};

const INVERT = "invert(1) hue-rotate(180deg) saturate(.92) brightness(1.02)";

export function StarPortal({ variant = "star-portal", ...props }: StarPortalProps) {
  if (variant === "ignition-button") return <IgnitionButton mode={props.mode} className={props.className} />;
  if (variant === "induction-button") return <InductionButton mode={props.mode} className={props.className} />;
  if (variant === "plasma-button") return <PlasmaButton mode={props.mode} className={props.className} />;
  if (variant === "tactile-button") return <TactileButton mode={props.mode} className={props.className} />;
  if (variant === "thinking-button") return <UploadingButton className={props.className} />;
  return <StarPortalStage {...props} />;
}

function StarPortalStage({ label = "Begin the journey", href = "#", mode = "dark", className }: Omit<StarPortalProps, "variant">) {
  const hostRef = useRef<HTMLDivElement>(null);
  const ambientRef = useRef<HTMLCanvasElement>(null);
  const portalRef = useRef<HTMLCanvasElement>(null);

  /* Both layers share one loop that stops off screen or in a hidden tab. */
  useEffect(() => {
    const host = hostRef.current, ambient = ambientRef.current, portal = portalRef.current;
    if (!host || !ambient || !portal) return undefined;
    const renderer = createStarPortalRenderer(ambient, portal);
    let frame = 0;
    let visible = true;
    const tick = () => {
      renderer.frame();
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

  const inert = (event: MouseEvent<HTMLAnchorElement>) => {
    if (href === "#") event.preventDefault();
  };
  const layerFilter = mode === "light" ? INVERT : undefined;

  return (
    <div
      ref={hostRef}
      className={cn("relative isolate flex h-full w-full min-h-0 min-w-0 items-center justify-center overflow-hidden", className)}
      style={{ background: mode === "light" ? "#f4f7fb" : "#0d0a12", fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif" }}
    >
      <canvas ref={ambientRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 block h-full w-full" style={{ filter: layerFilter }} />
      <canvas ref={portalRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 block h-full w-full mix-blend-screen" style={{ filter: layerFilter }} />
      <a
        href={href}
        onClick={inert}
        className="relative z-[2] flex flex-none items-center gap-1.5 rounded-full px-6 py-3 text-[13px] font-semibold text-[#0d0a12] no-underline transition-all duration-[400ms] ease-[ease] hover:-translate-y-px"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(240,220,205,0.9) 50%, rgba(220,240,255,0.9) 100%)",
          boxShadow: "0 0 20px rgba(255, 255, 255, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.6)",
        }}
        onMouseEnter={(event) => { event.currentTarget.style.boxShadow = "0 0 30px rgba(255, 220, 180, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.8)"; }}
        onMouseLeave={(event) => { event.currentTarget.style.boxShadow = "0 0 20px rgba(255, 255, 255, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.6)"; }}
      >
        {label}
        <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2} />
      </a>
    </div>
  );
}
`;export{e as default};