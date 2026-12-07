var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/sliding-text-cta.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the button is rebuilt as a React component with Tailwind v4 classes; the Tailwind CDN script and the preview page's centering script are dropped.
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
import { cn } from "@/lib/utils";

export type SlidingTextCtaProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & { label?: string };

export function SlidingTextCta({ label = "Download Mac app", className, type = "button", ...props }: SlidingTextCtaProps) {
  return (
    <button
      type={type}
      className={cn(
        "group relative inline-flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-full border border-neutral-600 bg-neutral-800 px-[20px] py-[12px] font-semibold tracking-tight text-neutral-400 shadow-[0_2.8px_2.2px_rgba(0,0,0,0.3),0_6.7px_5.3px_rgba(0,0,0,0.35),0_12.5px_10px_rgba(0,0,0,0.4)] transition-all duration-[1000ms] ease-[cubic-bezier(0.15,0.83,0.66,1)] hover:-translate-y-[3px] hover:text-white",
        className,
      )}
      {...props}
    >
      <span className="relative z-10 rounded-full font-medium transition-all duration-500 ease-out group-hover:translate-y-8 group-hover:opacity-0 group-hover:blur-md">{label}</span>
      <span aria-hidden="true" className="absolute inset-0 z-10 flex -translate-y-8 items-center justify-center rounded-full font-medium opacity-0 blur-md transition-all duration-300 ease-in-out group-hover:translate-y-0 group-hover:opacity-100 group-hover:blur-none">{label}</span>
      <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-[1px] w-[70%] -translate-x-1/2 rounded-full bg-linear-to-r from-transparent via-neutral-200 to-transparent blur-[2px] transition-all duration-[1000ms] ease-[cubic-bezier(0.15,0.83,0.66,1)] group-hover:opacity-80" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-full rounded-full bg-linear-to-t from-white/20 via-white/10 to-transparent transition-all duration-[1000ms] ease-[cubic-bezier(0.15,0.83,0.66,1)] group-hover:opacity-60" />
    </button>
  );
}
`;export{e as default};