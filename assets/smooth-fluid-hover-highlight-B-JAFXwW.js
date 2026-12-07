var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/components/fluid-hover-highlight), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-fluid-hover-highlight.tsx; imports point at sibling smooth-* folders and registry/smooth-lib.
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
import {
  AnimatePresence,
  motion,
  type Transition,
  useReducedMotion,
} from "motion/react";
import type {
  ItemRect,
  UseFluidHoverReturn,
} from "../smooth-lib/use-fluid-hover";
import { spring } from "../smooth-lib/springs";

/** What the highlight reads off the hook. */
export type FluidHoverSource = Pick<
  UseFluidHoverReturn,
  "activeIndex" | "itemRects" | "isMeasured" | "sessionRef"
>;

interface HighlightFromHook {
  /** Keep list state but show nothing (closed popup). */
  hidden?: boolean;
  hover: FluidHoverSource;
  rect?: never;
  session?: never;
}

interface HighlightFromRect {
  hidden?: never;
  hover?: never;
  /** Rect in the container's coordinate space; \`null\` fades out. */
  rect: ItemRect | null;
  session: number;
}

export type FluidHoverHighlightProps = (
  | HighlightFromHook
  | HighlightFromRect
) & {
  className?: string;
  /** Where a fresh session fades in from (e.g. checked row). */
  from?: ItemRect | null;
  /** Positional spring. \`false\` snaps with no travel. */
  transition?: Transition | false;
};

const fade: Transition = { duration: 0.08 };
const snap: Transition = { duration: 0 };

export const toTarget = (rect: ItemRect) => ({
  height: rect.height,
  width: rect.width,
  x: rect.left,
  y: rect.top,
});

export const resolveHighlightTransition = (
  transition: Transition | false | undefined,
  reduceMotion: boolean
): Transition => {
  const positional =
    transition === false || reduceMotion ? snap : (transition ?? spring.fast);
  return { ...positional, opacity: fade };
};

export const resolveHighlightSource = (
  props: FluidHoverHighlightProps
): { rect: ItemRect | null; session: number } => {
  if (props.hover) {
    const { activeIndex, itemRects, isMeasured, sessionRef } = props.hover;
    const rect =
      !props.hidden && isMeasured && activeIndex !== null
        ? (itemRects[activeIndex] ?? null)
        : null;
    return { rect, session: sessionRef.current };
  }
  return { rect: props.rect, session: props.session };
};

/**
 * Absolute fill that springs between \`useFluidHover\` rects.
 * Container must be \`position: relative\`. Owns no radius/z-index — pass via className.
 */
export const FluidHoverHighlight = (props: FluidHoverHighlightProps) => {
  const { from, className, transition } = props;
  const { rect, session } = resolveHighlightSource(props);
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <AnimatePresence>
      {rect ? (
        <motion.div
          animate={{ opacity: 1, ...toTarget(rect) }}
          className={cn(
            "pointer-events-none absolute top-0 left-0 bg-foreground/5",
            className
          )}
          data-slot="fluid-hover-highlight"
          exit={{ opacity: 0, transition: spring.fast.exit }}
          initial={{ opacity: 0, ...toTarget(from ?? rect) }}
          key={session}
          style={{ position: "absolute" }}
          transition={resolveHighlightTransition(transition, reduceMotion)}
        />
      ) : null}
    </AnimatePresence>
  );
};

export default FluidHoverHighlight;
`;export{e as default};