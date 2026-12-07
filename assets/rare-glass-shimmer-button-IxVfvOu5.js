var e=`// From RareUI (https://github.com/Codewithswappy/rareui/blob/main/components/rareui/GlassShimmerButton/GlassShimmerButton.tsx), MIT. Copyright (c) 2025 Swapnil Kalambe (RareUI).
// Adapted for Chloe's component shelf: styled-jsx keyframes moved to a plain <style> tag, neutral fills swapped for foreground/background tokens.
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

import type React from "react";
import { cn } from "@/lib/utils";

interface GlassShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function GlassShimmerButton({ children, className, ...props }: GlassShimmerButtonProps) {
  return (
    <>
      <style>{\`
        @keyframes rare-glass-shimmer {
          0% { transform: translateX(-150%) skewX(-20deg); }
          100% { transform: translateX(150%) skewX(-20deg); }
        }
      \`}</style>
      <button
        className={cn(
          "group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full",
          "border border-white/10 px-8 py-3",
          "text-base font-medium text-background transition-all duration-300",
          "hover:scale-105 active:scale-95",
          "shadow-[0_0_20px_rgba(0,0,0,0.1)] backdrop-blur-md",
          "bg-foreground/90 hover:bg-foreground",
          className
        )}
        {...props}
      >
        {/* Shimmer animation element */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
          style={{
            background: "linear-gradient(to right, transparent, color-mix(in oklab, var(--background) 45%, transparent) 50%, transparent)",
            animation: "rare-glass-shimmer 2.5s infinite linear",
            width: "200%",
            left: "-50%",
          }}
        />

        {/* Static glass gloss top */}
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/40 to-transparent opacity-50" />

        {/* Static glass gloss bottom */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent opacity-30" />

        {/* Content */}
        <span className="relative z-10 tracking-wide drop-shadow-sm">{children}</span>

        {/* Local glow on hover */}
        <div className="absolute inset-0 -z-10 bg-white/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </button>
    </>
  );
}
`;export{e as default};