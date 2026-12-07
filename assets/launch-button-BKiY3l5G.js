var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/neuform-isolated/sources/launch-button.html), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: the button is rebuilt as a React component with Tailwind v4 classes and the lucide-react Zap icon; the Tailwind CDN script and the preview page's centering script are dropped.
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
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export type LaunchButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & { label?: string };

export function LaunchButton({ label = "Initialize Launch", className, type = "button", ...props }: LaunchButtonProps) {
  return (
    <button type={type} className={cn("group/btn relative cursor-pointer", className)} {...props}>
      <div aria-hidden="true" className="absolute -inset-1 rounded-xl bg-amber-500/40 opacity-40 blur-sm transition duration-500 group-hover/btn:opacity-75" />
      <div className="relative flex items-center gap-3 rounded-xl bg-linear-to-b from-amber-200 via-amber-300 to-amber-500 px-8 py-4 text-amber-950 shadow-[0_0_0_1px_rgba(251,191,36,0.5),0_4px_0_#b45309,0_10px_15px_-3px_rgba(0,0,0,0.5)] transition-all duration-150 active:translate-y-[2px] active:shadow-[0_0_0_1px_rgba(251,191,36,0.5),0_2px_0_#b45309]">
        <span className="text-lg font-medium tracking-tight">{label}</span>
        <Zap aria-hidden="true" className="h-5 w-5 fill-amber-950/20" strokeWidth={1.5} />
      </div>
    </button>
  );
}
`;export{e as default};