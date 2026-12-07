var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/gradient-beam-cta.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the button is rebuilt as a React component with Tailwind v4 classes, a prefixed stylesheet for its two keyframes and the lucide-react ArrowRight icon; the Tailwind CDN script, the unused font-geist class and the centering script are dropped.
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

import type { ButtonHTMLAttributes } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import "./gradient-beam-cta.css";

export type GradientBeamCtaProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & { label?: string };

export function GradientBeamCta({ label = "Start Building", className, type = "button", ...props }: GradientBeamCtaProps) {
  return (
    <button
      type={type}
      className={cn("group relative isolate flex cursor-pointer items-center justify-center overflow-hidden rounded-full px-12 py-5 text-sm font-medium uppercase tracking-widest text-white transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_-10px_rgba(234,88,12,0.5)] focus:outline-none", className)}
      {...props}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden rounded-full p-[1px]">
        <div className="tui-gbcta-beam absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_0_300deg,#ea580c_360deg)]" />
        <div className="absolute inset-[1px] rounded-full bg-black" />
      </div>
      <div aria-hidden="true" className="absolute inset-[2px] -z-10 overflow-hidden rounded-full bg-zinc-950">
        <div className="absolute inset-0 bg-linear-to-b from-zinc-800/60 to-transparent" />
        <div className="tui-gbcta-dots absolute inset-0 opacity-30 mix-blend-overlay" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-1/2 w-2/3 -translate-x-1/2 rounded-full bg-orange-500/10 blur-2xl transition-colors duration-500 group-hover:bg-orange-500/30" />
      </div>
      <span className="relative z-10 text-white/90 transition-colors group-hover:text-white">{label}</span>
      <ArrowRight aria-hidden="true" className="relative z-10 ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
    </button>
  );
}
`;export{e as default};