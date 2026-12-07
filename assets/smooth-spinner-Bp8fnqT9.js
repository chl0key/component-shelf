var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/spinner), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-spinner.tsx; imports point at sibling smooth-* folders and registry/smooth-lib.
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
import { motion, useReducedMotion } from "motion/react";
import { type ComponentProps, useCallback, useRef } from "react";
import {
  EASE_LINEAR,
  LOOP_CLASS,
  LOOP_REPEAT_DELAY,
  loopTransition,
  useLoopInView,
} from "../smooth-lib/animation";

export type SpinnerSize = "sm" | "md" | "lg";

export interface SpinnerProps extends Omit<ComponentProps<"span">, "children"> {
  /** Accessible name when no visible label is shown */
  "aria-label"?: string;
  /** Visual size */
  size?: SpinnerSize;
}

const SIZE_CLASS: Record<SpinnerSize, string> = {
  lg: "size-6 border-2",
  md: "size-4 border-2",
  sm: "size-3 border-[1.5px]",
};

/**
 * SmoothUI Spinner — indeterminate loading indicator. SmoothUI-owned.
 */
export default function Spinner({
  "aria-label": ariaLabel = "Loading",
  className,
  ref,
  size = "md",
  ...props
}: SpinnerProps) {
  const shouldReduceMotion = useReducedMotion();
  const hostRef = useRef<HTMLSpanElement>(null);
  const inView = useLoopInView(hostRef);
  const setRef = useCallback(
    (node: HTMLSpanElement | null) => {
      hostRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref]
  );
  const spinning = !shouldReduceMotion && inView;

  return (
    <span
      aria-label={ariaLabel}
      className={cn("inline-flex shrink-0 text-foreground", className)}
      data-slot="spinner"
      ref={setRef}
      role="status"
      {...props}
    >
      <motion.span
        animate={spinning ? { rotate: 360 } : undefined}
        aria-hidden
        className={cn(
          "inline-block rounded-full border-current border-r-transparent",
          spinning && LOOP_CLASS,
          SIZE_CLASS[size]
        )}
        transition={
          spinning
            ? loopTransition(
                { duration: 0.7, ease: EASE_LINEAR },
                LOOP_REPEAT_DELAY.spin
              )
            : { duration: 0 }
        }
      />
    </span>
  );
}
`;export{e as default};