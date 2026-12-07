var e=`"use client";
// From RareUI (https://github.com/Codewithswappy/rareui/blob/main/components/rareui/Neumorphism3DButton/Neumorphism3DButton.tsx), MIT. Copyright (c) 2025 Swapnil Kalambe (RareUI).
// Adapted for Chloe's component shelf: dark: variants rekeyed to the shelf theme (data-theme or OS) with a custom variant class, className prop added.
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

interface Neumorphism3DButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export const Neumorphism3DButton = ({ children = "Click Me", onClick, disabled, className }: Neumorphism3DButtonProps) => {
  const [isActive, setIsActive] = React.useState(false);

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
      onMouseLeave={() => setIsActive(false)}
      className={cn(
        "rare-neu relative cursor-pointer rounded-full transition-all duration-300 outline-none [-webkit-tap-highlight-color:transparent]",
        "bg-[var(--neu-bg)] shadow-[var(--neu-outer)]",
        className
      )}
    >
      <style>{\`
        .rare-neu {
          --neu-bg: #e5e5e5;
          --neu-outer: -0.15em -0.15em 0.15em -0.075em rgba(255,255,255,1), 0.0375em 0.0375em 0.0675em 0 rgba(0,0,0,0.15);
          --neu-sheen: linear-gradient(-135deg, rgba(0,0,0,0.2), transparent 20%, transparent 100%);
          --neu-sheen-blend: multiply;
          --neu-drop: 0 0.05em 0.05em -0.01em rgba(0,0,0,0.2), 0 0.01em 0.01em -0.01em rgba(0,0,0,0.1), 0.15em 0.3em 0.1em -0.01em rgba(0,0,0,0.05);
          --neu-face: linear-gradient(135deg, rgba(240,240,240,1), rgba(210,210,210,1));
          --neu-inset-rest: inset -0.05em -0.05em 0.05em 0 rgba(0,0,0,0.1), inset 0.025em 0.05em 0.1em 0 rgba(255,255,255,1);
          --neu-inset-press: inset 0.1em 0.15em 0.05em 0 rgba(0,0,0,0.1), inset -0.025em -0.03em 0.05em 0.025em rgba(255,255,255,0.5);
          --neu-ink-from: #262626;
          --neu-ink-to: #525252;
        }
        @media (prefers-color-scheme: dark) {
          :root:not([data-theme="light"]) .rare-neu { DARK }
        }
        :root[data-theme="dark"] .rare-neu { DARK }
      \`.replace(
        /DARK/g,
        \`--neu-bg: #171717;
          --neu-outer: -0.15em -0.15em 0.15em -0.075em rgba(255,255,255,0.05), 0.0375em 0.0375em 0.0675em 0 rgba(0,0,0,0.5);
          --neu-sheen: linear-gradient(-135deg, rgba(255,255,255,0.1), transparent 20%, transparent 100%);
          --neu-sheen-blend: overlay;
          --neu-drop: 0 0.05em 0.05em -0.01em rgba(0,0,0,0.5), 0 0.01em 0.01em -0.01em rgba(0,0,0,0.3), 0.15em 0.3em 0.1em -0.01em rgba(0,0,0,0.2);
          --neu-face: linear-gradient(135deg, rgba(40,40,40,1), rgba(20,20,20,1));
          --neu-inset-rest: inset -0.05em -0.05em 0.05em 0 rgba(0,0,0,0.5), inset 0.025em 0.05em 0.1em 0 rgba(255,255,255,0.1);
          --neu-inset-press: inset 0.1em 0.15em 0.05em 0 rgba(0,0,0,0.5), inset -0.025em -0.03em 0.05em 0.025em rgba(255,255,255,0.1);
          --neu-ink-from: #f5f5f5;
          --neu-ink-to: #d4d4d4;\`
      )}</style>
      <div
        className={cn(
          "pointer-events-none absolute inset-0 rounded-full",
          "top-[-0.15em] left-[-0.15em] h-[calc(100%+0.3em)] w-[calc(100%+0.3em)]",
          "opacity-25 blur-[0.0125em]"
        )}
        style={{ background: "var(--neu-sheen)", mixBlendMode: "var(--neu-sheen-blend)" as React.CSSProperties["mixBlendMode"] }}
      />

      <div
        className="relative rounded-full transition-all duration-300"
        style={{ boxShadow: isActive ? "0 0 0 0 rgba(0,0,0,0.2)" : "var(--neu-drop)" }}
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-full px-6 py-4 transition-all duration-250",
            isActive ? "scale-[0.975]" : "scale-100"
          )}
          style={{ background: "var(--neu-face)", boxShadow: isActive ? "var(--neu-inset-press)" : "var(--neu-inset-rest)" }}
        >
          <span
            className={cn(
              "relative block bg-clip-text text-sm font-medium tracking-tight text-transparent drop-shadow-sm transition-transform duration-250 select-none",
              isActive ? "scale-[0.975]" : "scale-100"
            )}
            style={{ backgroundImage: "linear-gradient(to bottom right, var(--neu-ink-from), var(--neu-ink-to))" }}
          >
            {children}
          </span>
        </div>
      </div>
    </button>
  );
};

export default Neumorphism3DButton;
`;export{e as default};