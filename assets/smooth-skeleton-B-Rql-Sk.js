var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/skeleton), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-skeleton.tsx; imports point at sibling smooth-* folders and registry/smooth-lib.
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
  EASE_IN_OUT,
  LOOP_CLASS,
  LOOP_REPEAT_DELAY,
  loopTransition,
  useLoopInView,
} from "../smooth-lib/animation";

export type SkeletonProps = ComponentProps<"div"> & {
  /** Animate a subtle shimmer across the block */
  shimmer?: boolean;
};

/**
 * SmoothUI Skeleton — loading placeholder. SmoothUI-owned.
 */
export default function Skeleton({
  className,
  ref,
  shimmer = true,
  ...props
}: SkeletonProps) {
  const shouldReduceMotion = useReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);
  const inView = useLoopInView(hostRef);
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      hostRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref]
  );
  const animate = shimmer && !shouldReduceMotion && inView;

  return (
    <div
      aria-hidden
      className={cn(
        "relative overflow-hidden rounded-md bg-foreground/10",
        className
      )}
      data-slot="skeleton"
      ref={setRef}
      {...props}
    >
      {animate ? (
        <motion.span
          animate={{ transform: ["translateX(-100%)", "translateX(100%)"] }}
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-foreground/10 to-transparent",
            LOOP_CLASS
          )}
          data-slot="skeleton-shimmer"
          initial={{ transform: "translateX(-100%)" }}
          transition={loopTransition(
            { duration: 1.2, ease: EASE_IN_OUT },
            LOOP_REPEAT_DELAY.shimmer
          )}
        />
      ) : null}
    </div>
  );
}
`;export{e as default};