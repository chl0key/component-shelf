var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/components/gooey-filter), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-gooey-filter.tsx; code unchanged.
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

import { cn } from "@/lib/utils";
import { type ElementType, type ReactNode, useId } from "react";

const DEFAULT_STRENGTH = 8;
const DEFAULT_CONTRAST = 18;
const CONTRAST_TO_STRENGTH_RATIO = DEFAULT_CONTRAST / DEFAULT_STRENGTH;
const MATRIX_ALPHA_OFFSET_RATIO = -0.5;

export interface GooeyFilterProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  contrast?: number;
  disabled?: boolean;
  intensity?: number;
  strength?: number;
}

/**
 * Returns a unique, DOM-safe id suitable for referencing an SVG filter via
 * \`url(#id)\`, generated with React's \`useId\`.
 */
export const useGooeyFilterId = (): string => useId();

export default function GooeyFilter({
  as,
  children,
  className,
  contrast,
  disabled = false,
  intensity,
  strength,
}: GooeyFilterProps) {
  const filterId = useGooeyFilterId();
  const Wrapper = as ?? "div";

  const resolvedStrength = strength ?? intensity ?? DEFAULT_STRENGTH;
  const resolvedContrast =
    contrast ??
    (intensity === undefined
      ? DEFAULT_CONTRAST
      : intensity * CONTRAST_TO_STRENGTH_RATIO);

  if (disabled) {
    return <Wrapper className={className}>{children}</Wrapper>;
  }

  return (
    <>
      <svg
        aria-hidden="true"
        className="absolute"
        style={{ height: 0, overflow: "hidden", width: 0 }}
      >
        <defs>
          <filter id={filterId}>
            <feGaussianBlur
              in="SourceGraphic"
              result="blur"
              stdDeviation={resolvedStrength}
            />
            <feColorMatrix
              in="blur"
              result="goo"
              type="matrix"
              values={\`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 \${resolvedContrast} \${resolvedContrast * MATRIX_ALPHA_OFFSET_RATIO}\`}
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <Wrapper
        className={cn(className)}
        style={{ filter: \`url(#\${filterId})\` }}
      >
        {children}
      </Wrapper>
    </>
  );
}
`;export{e as default};