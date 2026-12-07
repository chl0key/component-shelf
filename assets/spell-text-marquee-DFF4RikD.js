var e=`"use client";
// From Spell UI (https://spell.sh/docs/text-marquee), MIT. Copyright (c) 2025 Spell UI.
// Adapted for Chloe's component shelf: file renamed to the shelf name.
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

interface TextMarqueeProps {
  children: React.ReactNode[];
  speed?: number;
  className?: string;
  prefix?: React.ReactNode;
  height?: number;
}

export function TextMarquee({
  children,
  speed = 1,
  className,
  prefix,
  height = 200,
}: TextMarqueeProps) {
  const count = React.Children.count(children);

  return (
    <>
      <style>
        {\`
          @keyframes slide-vertical {
            to {
              translate: 0 var(--destination);
            }
          }
        \`}
      </style>
      <div className={cn("flex relative", className)}>
        <div className="flex relative overflow-hidden flex-row gap-1 items-center w-min h-min">
          {prefix && (
            <div className="whitespace-pre size-auto relative">
              {prefix}
            </div>
          )}
          <div
            className="opacity-100 mask-[linear-gradient(rgba(0,0,0,0)_0%,rgb(0,0,0)_43.6902%,rgba(0,0,0,0)_100%)] relative w-auto overflow-hidden"
            style={{ height: \`\${height}px\` }}
          >
            <div
              className="relative h-full"
              style={{
                "--count": count,
                "--speed": speed,
              } as React.CSSProperties}
            >
              {React.Children.map(children, (child, index) => (
                <div
                  key={index}
                  className="h-[40px] flex items-center"
                  style={{
                    "--index": index,
                    "--origin": \`calc((var(--count) - var(--index)) * 100%)\`,
                    "--destination": \`calc((var(--index) + 1) * -100%)\`,
                    "--duration": \`calc(var(--speed) * \${count}s)\`,
                    "--delay":
                      \`calc((var(--duration) / var(--count)) * var(--index) - var(--duration))\`,
                    translate: \`0 var(--origin)\`,
                    animation:
                      \`slide-vertical var(--duration) var(--delay) infinite linear\`,
                  } as React.CSSProperties}
                >
                  {child}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
`;export{e as default};