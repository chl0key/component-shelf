var e=`"use client";

// From beUI (https://beui.dev/components/motion/range-slider/wave), MIT. Copyright (c) 2026 Saurabh Chauhan.
// Adapted for Chloe's component shelf: @/ imports point at files in this folder (cn stays at @/lib/utils); file renamed range-slider-wave.tsx -> beui-range-slider-wave.tsx.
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

// beui.dev/components/motion/range-slider/wave

import { motion, useReducedMotion } from "motion/react";
import { useMemo } from "react";

import { type SliderOptions, useSlider } from "./lib/hooks/use-slider";
import { TOUCH_GESTURE_CLASS } from "./lib/touch";
import { cn } from "@/lib/utils";

// Per-bar spring: soft enough that the crest wobbles as it travels.
const SPRING_BAR = { type: "spring", stiffness: 420, damping: 20, mass: 0.5 } as const;
/** Bar count that reads as a wave without turning into a stripe pattern. */
const BARS = 32;
/** Width of the crest in bars - bigger spreads the bell wider. */
const SPREAD = 2.6;

export interface WaveSliderProps extends SliderOptions {
  /** Number of bars drawn across the track. */
  bars?: number;
  /** Classes merged onto the slider track. */
  className?: string;
}

/**
 * Equalizer slider: bars rise into a crest around the handle position and fall
 * back as it passes, so the value reads as a travelling wave. Bars up to the
 * value are filled, the rest stay muted.
 */
export function WaveSlider({ bars = BARS, className, ...options }: WaveSliderProps) {
  const reduce = useReducedMotion();
  const { percent, dragging, trackProps, sliderProps } = useSlider(options);

  // Keys only change when the bar count does - the list never reorders.
  const keys = useMemo(() => Array.from({ length: bars }, (_, i) => \`bar-\${i}\`), [bars]);

  const head = (percent / 100) * (bars - 1);
  const lanes = keys.map((key, i) => {
    const distance = Math.abs(i - head);
    return {
      key,
      distance,
      // Gaussian crest centred on the handle.
      crest: Math.exp(-(distance ** 2) / (2 * SPREAD ** 2)),
      filled: i <= Math.round(head),
    };
  });

  return (
    <div
      {...trackProps}
      className={cn(
        "relative flex h-20 w-full touch-none items-center justify-between gap-1",
        TOUCH_GESTURE_CLASS,
        options.disabled
          ? "pointer-events-none opacity-50"
          : "cursor-grab active:cursor-grabbing",
        className,
      )}
    >
      {lanes.map((lane) => (
        <motion.span
          key={lane.key}
          className={cn(
            "h-14 flex-1 origin-center rounded-full",
            // /45 keeps the unfilled track above the 3:1 non-text contrast
            // floor in both themes (measured 4.16 dark / 3.13 light)
            lane.filled ? "bg-primary" : "bg-foreground/45",
          )}
          animate={{
            scaleY: reduce ? 0.4 : 0.22 + lane.crest * (dragging ? 0.78 : 0.6),
          }}
          transition={
            reduce
              ? { duration: 0 }
              : { ...SPRING_BAR, delay: Math.min(lane.distance * 0.012, 0.12) }
          }
        />
      ))}

      <button
        type="button"
        {...sliderProps}
        className="absolute inset-0 touch-none rounded-2xl outline-none ring-foreground/30 focus-visible:ring-4"
      />
    </div>
  );
}
`;export{e as default};