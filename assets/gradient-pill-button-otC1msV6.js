var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/gradient-pill-button.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the button is rebuilt as a React component with Tailwind v4 classes and the lucide-react ArrowRight icon; ThreeUI's dark-mode colour rewrite is the default mode and the authored light look is mode="light"; the border ring pseudo-element is an inner span; the Tailwind CDN script and centering script are dropped.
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
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type GradientPillButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  label?: string;
  /** Light is the authored look; dark is ThreeUI's mirrored fill for dark pages. */
  mode?: "dark" | "light";
};

/* The 1px gradient ring was a ::before masked to the border box; here it is an inner span with the same mask. */
const ringStyle: CSSProperties = {
  padding: 1,
  borderRadius: 9999,
  background: "linear-gradient(180deg, rgba(255, 255, 255, 0.8), rgba(0, 0, 0, 0.4), rgba(255, 255, 255, 0.8))",
  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
  WebkitMaskComposite: "xor",
  maskComposite: "exclude",
};

export function GradientPillButton({ label = "Demo Lesson", mode = "dark", className, type = "button", style, ...props }: GradientPillButtonProps) {
  const dark = mode === "dark";
  return (
    <button
      type={type}
      className={cn(
        "relative flex cursor-pointer items-center gap-2 rounded-full bg-linear-to-b px-6 py-3 text-sm font-medium transition-all",
        dark ? "from-white/[0.16] via-white/[0.07] to-white/[0.16] text-slate-200 hover:bg-white/10" : "from-black/10 via-black/20 to-black/10 text-slate-600 hover:bg-slate-50",
        className,
      )}
      style={{ boxShadow: "0 18px 35px rgba(31, 41, 55, 0.25), 0 0 0 1px rgba(209, 213, 219, 0.3)", color: "#e5e7eb", ...style }}
      {...props}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={ringStyle} />
      <span className={cn("text-sm font-medium tracking-tight", dark ? "text-white/70" : "text-black/60")}>{label}</span>
      <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} color={dark ? "#e5e7eb" : "#666"} />
    </button>
  );
}
`;export{e as default};