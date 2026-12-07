var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/glassmorphism-cta.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: rebuilt as a React button with Tailwind v4 classes, a prefixed stylesheet for the two rotations and the lucide-react WandSparkles icon; the remote advisor headshot photo is replaced by a gradient initials avatar so nothing loads from the network.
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

import type { ButtonHTMLAttributes, CSSProperties } from "react";
import { WandSparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import "./glassmorphism-cta.css";

export type GlassmorphismCtaProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  label?: string;
  /** Up to two letters shown in the round avatar where the original had a photo. */
  initials?: string;
};

const shimmerVars = {
  "--spread": "90deg",
  "--shimmer-color": "rgba(255,255,255,0.6)",
  "--speed": "4s",
  "--cut": "1px",
  "--bg": "rgba(255, 255, 255, 0.05)",
} as CSSProperties;

export function GlassmorphismCta({ label = "Generate My Site", initials = "AI", className, type = "button", style, ...props }: GlassmorphismCtaProps) {
  return (
    <button
      type={type}
      className={cn("group relative isolate inline-flex cursor-pointer overflow-hidden rounded-full shadow-[0_8px_40px_rgba(129,140,248,0.25)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_8px_rgba(129,140,248,0.35)]", className)}
      style={{ ...shimmerVars, ...style }}
      {...props}
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="tui-gmcta-rotor absolute inset-[-200%] h-[400%] w-[400%]">
          <div className="absolute inset-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute rounded-full backdrop-blur-sm [background:var(--bg)] [inset:var(--cut)]" />
      <div className="relative z-10 flex items-center gap-3 overflow-hidden rounded-full px-4 py-3 text-base font-medium text-white">
        <div aria-hidden="true" className="tui-gmcta-beam" />
        <div aria-hidden="true" className="absolute inset-px rounded-full bg-[rgba(10,11,20,0.8)] backdrop-blur-[8px]" />
        <span aria-hidden="true" className="relative z-10 grid h-8 w-8 place-items-center rounded-full bg-linear-to-br from-indigo-300 to-violet-500 text-[11px] font-semibold tracking-wide text-white ring-2 ring-white/10">
          {initials.slice(0, 2)}
        </span>
        <span className="relative z-10 whitespace-nowrap font-sans">{label}</span>
        <span aria-hidden="true" className="relative z-10 ml-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
          <WandSparkles className="h-4 w-6 text-white" strokeWidth={1.5} />
        </span>
      </div>
    </button>
  );
}
`;export{e as default};