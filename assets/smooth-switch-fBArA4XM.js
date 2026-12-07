var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/switch), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-switch.tsx; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and the focus-ring, overlay-surface and state-transition utilities became smooth-* classes; both are defined in src/vendor/smoothui.css; imports point at sibling smooth-* folders and registry/smooth-lib.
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

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import type { ComponentPropsWithRef } from "react";
import { useState } from "react";
import { SPRING_DEFAULT } from "../smooth-lib/animation";

interface SwitchOwnProps {
  /** Accessible name, for switches without a visible \`<label>\` */
  "aria-label"?: string;
  /** ID of the element labelling the switch */
  "aria-labelledby"?: string;
  /** Whether the switch is checked (controlled) */
  checked?: boolean;
  /** Optional CSS class */
  className?: string;
  /** Whether the switch is initially checked (uncontrolled) */
  defaultChecked?: boolean;
  /** Whether the switch is disabled */
  disabled?: boolean;
  /** ID for label association */
  id?: string;
  /** Name attribute for form submission */
  name?: string;
  /** Callback when the checked state changes */
  onCheckedChange?: (checked: boolean) => void;
  /** Whether the switch is required */
  required?: boolean;
  /** Value attribute for form submission */
  value?: string;
}

/**
 * Native \`<button>\` attributes forwarded to the control: \`ref\`, \`aria-*\`,
 * \`data-*\`, \`onBlur\`, \`onFocus\` and the rest, so form libraries and error
 * wiring (\`aria-describedby\`, \`aria-invalid\`) reach the element.
 */
type SwitchNativeProps = Omit<
  ComponentPropsWithRef<"button">,
  keyof SwitchOwnProps | "children" | "defaultValue" | "onChange" | "type"
>;

export type SwitchProps = SwitchOwnProps & SwitchNativeProps;

const MotionThumb = motion.span;

const THUMB_OFF = "translateX(0.125rem)";
const THUMB_ON = "translateX(1rem)";

/**
 * SmoothUI Switch — Base UI twin (default).
 * Same public props as the Radix twin; headless via \`@base-ui/react/switch\`.
 */
export default function Switch({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  checked,
  className,
  defaultChecked = false,
  disabled = false,
  id,
  name,
  onCheckedChange,
  required,
  value,
  ...props
}: SwitchProps) {
  const shouldReduceMotion = useReducedMotion();
  const [uncontrolledChecked, setUncontrolledChecked] =
    useState(defaultChecked);
  const isOn = checked ?? uncontrolledChecked;

  return (
    <SwitchPrimitive.Root
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      checked={isOn}
      className={cn(
        "peer smooth-state-transition smooth-focus-ring inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent shadow-xs outline-none focus-visible:border-ring disabled:cursor-not-allowed",
        // Avoid root opacity — translucent tracks vanish on dark stages
        disabled
          ? isOn
            ? "bg-muted-foreground"
            : "bg-foreground/35"
          : isOn
            ? "bg-[var(--color-brand,oklch(0.72_0.2_352.53))]"
            : "bg-foreground/40",
        className
      )}
      data-slot="switch"
      disabled={disabled}
      id={id}
      name={name}
      nativeButton
      onCheckedChange={(next) => {
        if (checked === undefined) {
          setUncontrolledChecked(next);
        }
        onCheckedChange?.(next);
      }}
      // Native props go on the rendered <button>: Base UI types the root as a
      // span, and merges the render element's props and ref into it.
      render={<button type="button" {...props} />}
      required={required}
      value={value}
    >
      <SwitchPrimitive.Thumb
        className="pointer-events-none block"
        data-slot="switch-thumb"
        render={
          <MotionThumb
            animate={{
              transform: isOn ? THUMB_ON : THUMB_OFF,
            }}
            className={cn(
              "pointer-events-none block size-4 rounded-full ring-0",
              disabled
                ? "bg-[var(--color-thumb,#fff)] shadow-sm"
                : isOn
                  ? "bg-[var(--color-thumb,#fff)]"
                  : "bg-background dark:bg-foreground"
            )}
            transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
          />
        }
      />
    </SwitchPrimitive.Root>
  );
}
`;export{e as default};