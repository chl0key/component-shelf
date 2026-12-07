var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/badge), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-badge.tsx; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and the focus-ring, overlay-surface and state-transition utilities became smooth-* classes; both are defined in src/vendor/smoothui.css; imports point at sibling smooth-* folders and registry/smooth-lib.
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
import { type ComponentProps, type ReactNode, useRef } from "react";
import {
  EASE_OUT,
  LOOP_CLASS,
  LOOP_REPEAT_DELAY,
  loopTransition,
  useLoopInView,
} from "../smooth-lib/animation";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "outline"
  | "destructive"
  | "success"
  | "warning";

export type BadgeSize = "sm" | "md";

export interface BadgeProps extends Omit<ComponentProps<"span">, "children"> {
  /** Optional leading icon or indicator */
  children?: ReactNode;
  /** Visual size */
  size?: BadgeSize;
  /** Color / emphasis treatment */
  variant?: BadgeVariant;
}

export type StatusDotStatus = "online" | "offline" | "busy" | "away";

export type StatusDotSize = "sm" | "md" | "lg";

export interface StatusDotProps {
  /** Optional CSS class names */
  className?: string;
  /** Pulse animation for live presence (honors reduced motion) */
  pulse?: boolean;
  /** Dot diameter */
  size?: StatusDotSize;
  /** Presence / health state */
  status?: StatusDotStatus;
}

const BADGE_VARIANT: Record<BadgeVariant, string> = {
  default: "border-transparent bg-primary text-primary-foreground",
  destructive:
    "border-transparent bg-[var(--color-destructive,oklch(0.577_0.245_27.325))] text-[var(--color-destructive-fg,#fff)] dark:bg-[var(--color-destructive,oklch(0.577_0.245_27.325))]/80",
  outline: "border-foreground/25 bg-transparent text-foreground",
  secondary: "border-transparent bg-[var(--color-secondary,var(--muted))] text-[var(--color-secondary-foreground,var(--muted-foreground))]",
  success:
    "border-transparent bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  warning:
    "border-transparent bg-amber-500/15 text-amber-800 dark:text-amber-400",
};

const BADGE_SIZE: Record<BadgeSize, string> = {
  md: "h-5 gap-1 px-2 text-xs",
  sm: "h-4 gap-0.5 px-1.5 text-[10px]",
};

const DOT_SIZE: Record<StatusDotSize, string> = {
  lg: "size-3",
  md: "size-2.5",
  sm: "size-2",
};

const DOT_COLOR: Record<StatusDotStatus, string> = {
  away: "bg-[var(--color-warning,oklch(0.77_0.16_75))]",
  busy: "bg-[var(--color-destructive,oklch(0.577_0.245_27.325))]",
  offline: "bg-[var(--color-smooth-600,oklch(0.74_0_0))]",
  online: "bg-[var(--color-success,oklch(0.7_0.17_152))]",
};

/**
 * SmoothUI Badge — compact label / tag. SmoothUI-owned (no Base/Radix twin).
 */
export default function Badge({
  children,
  className,
  size = "md",
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "ease inline-flex w-fit shrink-0 items-center justify-center whitespace-nowrap rounded-full border font-medium transition-colors duration-200 [&_svg]:pointer-events-none [&_svg]:size-3",
        BADGE_SIZE[size],
        BADGE_VARIANT[variant],
        className
      )}
      data-slot="badge"
      data-variant={variant}
      {...props}
    >
      {children}
    </span>
  );
}

/**
 * Presence / health indicator. Place near avatars or list rows.
 */
export const StatusDot = ({
  className,
  pulse = false,
  size = "md",
  status = "online",
}: StatusDotProps) => {
  const shouldReduceMotion = useReducedMotion();
  const hostRef = useRef<HTMLSpanElement>(null);
  const inView = useLoopInView(hostRef);
  const showPulse =
    pulse && !shouldReduceMotion && status === "online" && inView;

  return (
    <span
      aria-label={status}
      className={cn(
        "relative inline-flex shrink-0 rounded-full",
        DOT_SIZE[size],
        DOT_COLOR[status],
        className
      )}
      data-slot="status-dot"
      data-status={status}
      ref={hostRef}
      role="status"
    >
      {showPulse ? (
        <motion.span
          animate={{ opacity: [0.55, 0], scale: [1, 1.85] }}
          aria-hidden
          className={cn(
            "absolute inset-0 rounded-full",
            DOT_COLOR[status],
            LOOP_CLASS
          )}
          transition={loopTransition(
            { duration: 1.4, ease: EASE_OUT },
            LOOP_REPEAT_DELAY.pulse
          )}
        />
      ) : null}
    </span>
  );
};
`;export{e as default};