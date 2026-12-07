var e=`"use client";
// From Spell UI (https://spell.sh/docs/spinner), MIT. Copyright (c) 2025 Spell UI.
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

import * as React from "react";
import { cn } from "@/lib/utils";

type SizeVariant = "sm" | "default" | "md" | "lg";
type SpeedVariant = "slow" | "normal" | "fast";

const SpinnerPrimitive = React.forwardRef<
  React.ElementRef<"svg">,
  React.SVGProps<SVGSVGElement>
>(
  ({ ...props }, ref) => {
    const id = React.useId();

    return (
      <svg ref={ref} data-slot-icon viewBox="0 0 24 24" {...props}>
        <defs>
          <linearGradient
            id={\`gradient-1-\${id}\`}
            x1="50%"
            x2="50%"
            y1="5.271%"
            y2="91.793%"
          >
            <stop offset="0%" stopColor="currentColor" />
            <stop offset="100%" stopColor="currentColor" stopOpacity={0.55} />
          </linearGradient>
          <linearGradient
            id={\`gradient-2-\${id}\`}
            x1="50%"
            x2="50%"
            y1="15.24%"
            y2="87.15%"
          >
            <stop offset="0%" stopColor="currentColor" stopOpacity={0} />
            <stop offset="100%" stopColor="currentColor" stopOpacity={0.55} />
          </linearGradient>
        </defs>
        <g fill="none">
          <path
            d="M8.749.021a1.5 1.5 0 0 1 .497 2.958A7.5 7.5 0 0 0 3 10.375a7.5 7.5 0 0 0 7.5 7.5v3c-5.799 0-10.5-4.7-10.5-10.5C0 5.23 3.726.865 8.749.021"
            fill={\`url(#gradient-1-\${id})\`}
            transform="translate(1.5 1.625)"
          />
          <path
            d="M15.392 2.673a1.5 1.5 0 0 1 2.119-.115A10.48 10.48 0 0 1 21 10.375c0 5.8-4.701 10.5-10.5 10.5v-3a7.5 7.5 0 0 0 5.007-13.084a1.5 1.5 0 0 1-.115-2.118"
            fill={\`url(#gradient-2-\${id})\`}
            transform="translate(1.5 1.625)"
          />
        </g>
      </svg>
    );
  },
);

SpinnerPrimitive.displayName = "SpellUI.SpinnerPrimitive";

const sizeClasses: Record<SizeVariant, string> = {
  sm: "h-4 w-4",
  default: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-8 w-8",
};

const speedClasses: Record<SpeedVariant, string> = {
  slow: "animate-[spin_2s_linear_infinite]",
  normal: "animate-spin",
  fast: "animate-[spin_0.5s_linear_infinite]",
};

interface SpinnerProps
  extends Omit<React.ComponentPropsWithoutRef<"svg">, "display" | "opacity"> {
  size?: SizeVariant;
  speed?: SpeedVariant;
  className?: string;
}

export const Spinner = React.forwardRef<
  React.ComponentRef<typeof SpinnerPrimitive>,
  SpinnerProps
>(
  ({ className, size = "md", speed = "normal", ...props }, ref) => {
    return (
      <span
        data-spinner
        className={cn(
          "inline-block",
          speedClasses[speed],
          sizeClasses[size],
          className,
        )}
      >
        <SpinnerPrimitive
          ref={ref}
          aria-hidden
          aria-label="Loading"
          role="presentation"
          className="h-full w-full"
          {...props}
        />
      </span>
    );
  },
);

Spinner.displayName = "SpellUI.Spinner";

export type { SpinnerProps };
`;export{e as default};