var e=`// From RareUI (https://github.com/Codewithswappy/rareui/blob/main/components/rareui/SoftButton/SoftButton.tsx), MIT. Copyright (c) 2025 Swapnil Kalambe (RareUI).
// Adapted for Chloe's component shelf: local cn swapped for @/lib/utils, comment-only classes removed, hover fill uses foreground/background tokens, dark shadows keyed to the shelf theme.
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

import React from "react";
import { cn } from "@/lib/utils";

interface SoftButtonProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

// Neumorphism needs very specific multi-layer shadows, so these are arbitrary values.
// Light: white highlight bottom-right, grey shadow top-left, plus inner highlight and shadow.
// Dark (via the --rare-soft-* variables below): the same, with faint white and deep black.
const SoftButton = ({ children = "Button", className, ...props }: SoftButtonProps) => {
  return (
    <div
      role="button"
      tabIndex={0}
      className={cn(
        "group relative top-0 left-0 m-0 flex h-[50px] w-[160px] cursor-pointer items-center justify-center",
        className
      )}
      {...props}
    >
      <style>{\`
        .rare-soft-face {
          --rare-soft-rest: 4px 4px 6px 0 rgba(255,255,255,0.5), -4px -4px 6px 0 rgba(116,125,136,0.5), inset -4px -4px 6px 0 rgba(255,255,255,0.2), inset 4px 4px 6px 0 rgba(0,0,0,0.4);
          --rare-soft-hover: 0 0 20px color-mix(in oklab, var(--primary) 60%, transparent), 4px 4px 8px 0 rgba(255,255,255,0.3), -4px -4px 8px 0 rgba(116,125,136,0.3);
        }
        @media (prefers-color-scheme: dark) {
          :root:not([data-theme="light"]) .rare-soft-face {
            --rare-soft-rest: 4px 4px 6px 0 rgba(255,255,255,0.05), -4px -4px 6px 0 rgba(0,0,0,0.5), inset -4px -4px 6px 0 rgba(255,255,255,0.05), inset 4px 4px 6px 0 rgba(0,0,0,0.6);
            --rare-soft-hover: 0 0 20px color-mix(in oklab, var(--primary) 60%, transparent), 4px 4px 8px 0 rgba(255,255,255,0.08), -4px -4px 8px 0 rgba(0,0,0,0.6);
          }
        }
        :root[data-theme="dark"] .rare-soft-face {
          --rare-soft-rest: 4px 4px 6px 0 rgba(255,255,255,0.05), -4px -4px 6px 0 rgba(0,0,0,0.5), inset -4px -4px 6px 0 rgba(255,255,255,0.05), inset 4px 4px 6px 0 rgba(0,0,0,0.6);
          --rare-soft-hover: 0 0 20px color-mix(in oklab, var(--primary) 60%, transparent), 4px 4px 8px 0 rgba(255,255,255,0.08), -4px -4px 8px 0 rgba(0,0,0,0.6);
        }
      \`}</style>
      <div className="rare-soft-face z-10 flex h-full w-full items-center justify-center rounded-[30px] border-t border-b border-white/10 bg-transparent font-medium tracking-[1px] text-foreground shadow-[var(--rare-soft-rest)] transition-all duration-[600ms] group-hover:scale-[1.05] group-hover:bg-foreground group-hover:tracking-[2px] group-hover:text-background group-hover:shadow-[var(--rare-soft-hover)] group-active:scale-[0.98]">
        {children}
      </div>
    </div>
  );
};

export { SoftButton };
export default SoftButton;
`;export{e as default};