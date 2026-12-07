var e=`"use client";
// From Spell UI (https://spell.sh/docs/marquee), MIT. Copyright (c) 2025 Spell UI.
// Adapted for Chloe's component shelf: styled-jsx (Next only) replaced by a plain <style> with shelf-unique keyframe names; the per-instance animation now sits in an inline style.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  duration?: number;
  pauseOnHover?: boolean;
  direction?: "left" | "right" | "up" | "down";
  fade?: boolean;
  fadeAmount?: number;
}

export function Marquee({
  children,
  className,
  duration = 20,
  pauseOnHover = false,
  direction = "left",
  fade = true,
  fadeAmount = 10,
  ...props
}: MarqueeProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = React.useState(false);

  const items = React.Children.toArray(children);
  const isVertical = direction === "up" || direction === "down";
  const animationName = isVertical
    ? (direction === "up" ? "spell-marquee-scroll-y" : "spell-marquee-scroll-y-reverse")
    : (direction === "left" ? "spell-marquee-scroll" : "spell-marquee-scroll-reverse");

  return (
    <>
      <style>
        {\`
        @keyframes spell-marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes spell-marquee-scroll-reverse {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        @keyframes spell-marquee-scroll-y {
          from {
            transform: translateY(0);
          }
          to {
            transform: translateY(-50%);
          }
        }

        @keyframes spell-marquee-scroll-y-reverse {
          from {
            transform: translateY(-50%);
          }
          to {
            transform: translateY(0);
          }
        }

      \`}
      </style>
      <div
        ref={containerRef}
        className={cn(
          "flex w-full overflow-hidden",
          isVertical && "flex-col",
          className,
        )}
        style={{
          ...(fade && {
            maskImage: isVertical
              ? \`linear-gradient(to bottom, transparent 0%, black \${fadeAmount}%, black \${
                100 - fadeAmount
              }%, transparent 100%)\`
              : \`linear-gradient(to right, transparent 0%, black \${fadeAmount}%, black \${
                100 - fadeAmount
              }%, transparent 100%)\`,
            WebkitMaskImage: isVertical
              ? \`linear-gradient(to bottom, transparent 0%, black \${fadeAmount}%, black \${
                100 - fadeAmount
              }%, transparent 100%)\`
              : \`linear-gradient(to right, transparent 0%, black \${fadeAmount}%, black \${
                100 - fadeAmount
              }%, transparent 100%)\`,
          }),
        }}
        onMouseEnter={() => pauseOnHover && setIsPaused(true)}
        onMouseLeave={() => pauseOnHover && setIsPaused(false)}
        {...props}
      >
        <div
          className={cn(
            "marquee-scroller flex shrink-0",
            isVertical && "flex-col",
          )}
          style={{
            animation: \`\${animationName} \${duration}s linear infinite\`,
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {items.map((item, index) => (
            <div
              key={\`first-\${index}\`}
              className={cn("flex shrink-0", isVertical && "w-full")}
            >
              {item}
            </div>
          ))}
          {items.map((item, index) => (
            <div
              key={\`second-\${index}\`}
              className={cn("flex shrink-0", isVertical && "w-full")}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
`;export{e as default};