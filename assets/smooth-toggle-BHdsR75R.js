var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/toggle), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-toggle.tsx; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and the focus-ring, overlay-surface and state-transition utilities became smooth-* classes; both are defined in src/vendor/smoothui.css; imports point at sibling smooth-* folders and registry/smooth-lib.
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

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import type { ComponentPropsWithRef } from "react";
import {
  PRESS_SCALE,
  PRESS_TRANSITION,
  SPRING_SNAPPY,
} from "../smooth-lib/animation";

interface ToggleOwnProps {
  /** Accessible name when no visible text */
  "aria-label"?: string;
  /** Children rendered inside the toggle */
  children?: React.ReactNode;
  /** Optional CSS class */
  className?: string;
  /** Uncontrolled initial pressed state */
  defaultPressed?: boolean;
  /** Whether the toggle is disabled */
  disabled?: boolean;
  /** Callback when pressed state changes */
  onPressedChange?: (pressed: boolean) => void;
  /** Controlled pressed state */
  pressed?: boolean;
  /** Value when used inside a ToggleGroup */
  value?: string;
}

/**
 * Native \`<button>\` attributes forwarded to the control: \`ref\`, \`aria-*\`,
 * \`data-*\`, \`onBlur\`, \`onFocus\` and the rest, so form libraries and error
 * wiring (\`aria-describedby\`, \`aria-invalid\`) reach the element.
 */
type ToggleNativeProps = Omit<
  ComponentPropsWithRef<"button">,
  keyof ToggleOwnProps | "defaultValue" | "onChange" | "type"
>;

export type ToggleProps = ToggleOwnProps & ToggleNativeProps;

const MotionButton = motion.button;

/**
 * SmoothUI Toggle — Base UI twin (default).
 * Pressed background + spring scale on press.
 */
export default function Toggle({
  "aria-label": ariaLabel,
  className,
  children,
  defaultPressed = false,
  disabled = false,
  onPressedChange,
  pressed,
  value,
  ...props
}: ToggleProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <TogglePrimitive
      {...props}
      aria-label={ariaLabel}
      className={cn(
        "pointer-coarse:after:-translate-1/2 relative inline-flex h-9 shrink-0 select-none items-center justify-center gap-2 rounded-md border border-transparent px-3 font-medium text-sm outline-none pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-10 pointer-coarse:after:min-w-10 pointer-coarse:after:content-['']",
        "bg-[var(--color-secondary,var(--muted))] text-muted-foreground",
        "smooth-state-transition smooth-focus-ring hover:bg-muted",
        "data-pressed:border-border data-pressed:bg-background data-pressed:text-foreground data-pressed:shadow-sm dark:data-pressed:bg-foreground/15",
        "data-disabled:pointer-events-none data-disabled:border-foreground/25 data-disabled:bg-foreground/10 data-disabled:text-muted-foreground",
        className
      )}
      data-slot="toggle"
      defaultPressed={defaultPressed}
      disabled={disabled}
      onPressedChange={(next) => {
        onPressedChange?.(next);
      }}
      pressed={pressed}
      render={
        <MotionButton
          transition={shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY}
          type="button"
          whileTap={
            shouldReduceMotion
              ? undefined
              : { scale: PRESS_SCALE, transition: PRESS_TRANSITION }
          }
        />
      }
      value={value}
    >
      {children}
    </TogglePrimitive>
  );
}
`;export{e as default};