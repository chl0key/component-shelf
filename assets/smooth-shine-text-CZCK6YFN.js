var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/components/shine-text), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-shine-text.tsx; imports point at sibling smooth-* folders and registry/smooth-lib.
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

import { motion, useReducedMotion } from "motion/react";
import { EASE_LINEAR } from "../smooth-lib/animation";

export interface ShineTextProps {
  /** Base text color (any CSS color). */
  baseColor?: string;
  children: string;
  className?: string;
  /** Duration of one sweep, in seconds. */
  duration?: number;
  /** Pause between sweeps, in seconds. */
  repeatDelay?: number;
  /** Color of the sweeping highlight band. */
  shineColor?: string;
}

/**
 * ShineText — a literal light sweep that glides across the text on a loop,
 * using a clipped moving gradient (metallic "shine" / shimmer). For the
 * catalog's fade+slide reveal see \`shimmer-sweep\`.
 */
export default function ShineText({
  children,
  className = "",
  duration = 2.5,
  repeatDelay = 0.6,
  baseColor = "var(--color-muted-foreground)",
  shineColor = "var(--color-foreground)",
}: ShineTextProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <span className={className} style={{ color: baseColor }}>
        {children}
      </span>
    );
  }

  return (
    <motion.span
      animate={{ backgroundPositionX: ["150%", "-150%"] }}
      className={className}
      style={{
        backgroundClip: "text",
        backgroundImage: \`linear-gradient(110deg, \${baseColor} 40%, \${shineColor} 50%, \${baseColor} 60%)\`,
        backgroundSize: "250% 100%",
        color: "transparent",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
      transition={{
        duration,
        ease: EASE_LINEAR,
        repeat: Number.POSITIVE_INFINITY,
        repeatDelay,
      }}
    >
      {children}
    </motion.span>
  );
}
`;export{e as default};