var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/gradient-cta.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the button is rebuilt as a React component with Tailwind v4 classes and the lucide-react Send icon; the Tailwind CDN script and the preview page's centering script are dropped.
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
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";

export type GradientCtaProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & { label?: string };

export function GradientCta({ label = "Start Free Pilot", className, type = "button", style, ...props }: GradientCtaProps) {
  return (
    <button
      type={type}
      className={cn("group relative cursor-pointer overflow-hidden rounded-full bg-linear-to-r from-[#FFEBB1] to-[#FFC438] px-8 py-4 font-medium text-orange-900 transition-all duration-300", className)}
      style={{ boxShadow: "0 15px 33px -12px rgba(255,162,42,0.9), inset 0 4px 6.3px rgba(252,220,134,1), inset 0 -5px 6.3px rgba(255,162,38,1)", ...style }}
      {...props}
    >
      <div aria-hidden="true" className="absolute inset-0 translate-y-full bg-white/20 transition-transform duration-300 group-hover:translate-y-0" />
      <span className="relative flex items-center gap-2">
        {label}
        <Send aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
      </span>
    </button>
  );
}
`;export{e as default};