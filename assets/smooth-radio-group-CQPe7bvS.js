var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/radio-group), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-radio-group.tsx; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and the focus-ring, overlay-surface and state-transition utilities became smooth-* classes; both are defined in src/vendor/smoothui.css; imports point at sibling smooth-* folders and registry/smooth-lib.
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

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import type React from "react";
import type { ComponentPropsWithRef } from "react";
import { Children, cloneElement, isValidElement, useId } from "react";
import { SPRING_DEFAULT } from "../smooth-lib/animation";

interface RadioGroupOwnProps {
  /** Radio items to render */
  children: React.ReactNode;
  /** Optional CSS class for the group container */
  className?: string;
  /** The default value when uncontrolled */
  defaultValue?: string;
  /** Whether the entire group is disabled */
  disabled?: boolean;
  /** Name attribute for form submission */
  name?: string;
  /** Callback when the selected value changes */
  onValueChange?: (value: string) => void;
  /** Orientation of the radio group for arrow key navigation */
  orientation?: "horizontal" | "vertical";
  /** Whether a selection is required */
  required?: boolean;
  /** The controlled value of the selected radio item */
  value?: string;
}

/**
 * Native \`<div>\` attributes forwarded to the group: \`ref\`, \`aria-label\`,
 * \`aria-describedby\`, \`aria-invalid\`, \`data-*\` and the rest.
 */
type RadioGroupNativeProps = Omit<
  ComponentPropsWithRef<"div">,
  keyof RadioGroupOwnProps | "defaultChecked" | "dir" | "onChange"
>;

export type RadioGroupProps = RadioGroupOwnProps & RadioGroupNativeProps;

interface RadioOwnProps {
  /** @internal Stagger index passed by RadioGroup */
  _staggerIndex?: number;
  /** Children (label content) to render next to the radio */
  children?: React.ReactNode;
  /** Optional CSS class */
  className?: string;
  /** Whether this radio is disabled */
  disabled?: boolean;
  /** ID for label association */
  id?: string;
  /** The value of this radio option */
  value: string;
}

/** Native \`<button>\` attributes forwarded to the radio: \`ref\`, \`aria-*\`, \`onBlur\`... */
type RadioNativeProps = Omit<
  ComponentPropsWithRef<"button">,
  keyof RadioOwnProps | "defaultValue" | "onChange" | "type"
>;

export type RadioProps = RadioOwnProps & RadioNativeProps;

const SPRING_DOT = {
  bounce: 0.1,
  duration: 0.25,
  type: "spring" as const,
};

const STAGGER_DELAY = 0.04;

/**
 * SmoothUI RadioGroup — Base UI twin (default).
 */
export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  className,
  children,
  name,
  required,
  orientation = "vertical",
  ...props
}: RadioGroupProps) {
  const shouldReduceMotion = useReducedMotion();

  let radioIndex = 0;
  const enhancedChildren = Children.map(children, (child) => {
    if (
      isValidElement(child) &&
      (child.type === Radio ||
        (child.type as { displayName?: string })?.displayName === "Radio")
    ) {
      const currentIndex = radioIndex;
      radioIndex += 1;
      return cloneElement(child as React.ReactElement<RadioProps>, {
        _staggerIndex: currentIndex,
      });
    }
    return child;
  });

  const content = shouldReduceMotion === true ? children : enhancedChildren;

  return (
    <RadioGroupPrimitive
      {...props}
      className={cn(
        orientation === "vertical" ? "grid gap-3" : "flex items-center gap-4",
        className
      )}
      data-slot="radio-group"
      defaultValue={defaultValue}
      disabled={disabled}
      name={name}
      onValueChange={onValueChange}
      required={required}
      value={value}
    >
      {content ?? null}
    </RadioGroupPrimitive>
  );
}

export function Radio({
  value,
  disabled = false,
  className,
  id,
  children,
  _staggerIndex,
  ...props
}: RadioProps) {
  const shouldReduceMotion = useReducedMotion();
  const staggerDelay =
    _staggerIndex === undefined ? 0 : _staggerIndex * STAGGER_DELAY;
  const generatedId = useId();
  const radioId = id ?? generatedId;

  const wrapper = (content: React.ReactNode) => {
    if (shouldReduceMotion || _staggerIndex === undefined) {
      return <div className="flex items-center gap-2">{content}</div>;
    }
    return (
      <motion.div
        animate={{ opacity: 1, transform: "translateY(0px)" }}
        className="flex items-center gap-2"
        initial={{ opacity: 0, transform: "translateY(4px)" }}
        transition={{
          ...SPRING_DEFAULT,
          delay: staggerDelay,
        }}
      >
        {content}
      </motion.div>
    );
  };

  return wrapper(
    <>
      <RadioPrimitive.Root
        className={cn(
          // Base UI defaults to an inline <span> — must be a flex box so size-4 sticks
          "group/radio smooth-state-transition inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-foreground/50 bg-background shadow-xs outline-none",
          "smooth-focus-ring hover:border-foreground focus-visible:border-ring",
          "disabled:cursor-not-allowed disabled:border-foreground/30 disabled:bg-muted disabled:hover:border-foreground/30",
          "aria-invalid:border-[var(--color-destructive,oklch(0.577_0.245_27.325))] aria-invalid:ring-[var(--color-destructive,oklch(0.577_0.245_27.325))]/20 dark:aria-invalid:ring-[var(--color-destructive,oklch(0.577_0.245_27.325))]/40",
          "data-checked:border-[var(--color-brand,oklch(0.72_0.2_352.53))] data-checked:hover:border-[var(--color-brand,oklch(0.72_0.2_352.53))] dark:bg-foreground/10",
          className
        )}
        data-slot="radio-group-item"
        disabled={disabled}
        id={radioId}
        nativeButton
        // Base UI types the root as a span; native props go on the rendered
        // <button>, whose props and ref Base UI merges in.
        render={<button type="button" {...props} />}
        value={value}
      >
        <RadioPrimitive.Indicator
          className="flex size-full items-center justify-center"
          data-slot="radio-group-indicator"
        >
          <motion.span
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, transform: "scale(1)" }
            }
            className="block size-2 rounded-full bg-[var(--color-brand,oklch(0.72_0.2_352.53))]"
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : {
                    opacity: 0,
                    transform: "scale(0)",
                    transition: { ...SPRING_DEFAULT, bounce: 0 },
                  }
            }
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, transform: "scale(0)" }
            }
            transition={shouldReduceMotion ? { duration: 0 } : SPRING_DOT}
          />
        </RadioPrimitive.Indicator>
      </RadioPrimitive.Root>
      {children ? (
        <label
          className={cn(
            "font-medium text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
            disabled && "cursor-not-allowed opacity-70"
          )}
          htmlFor={radioId}
        >
          {children}
        </label>
      ) : null}
    </>
  );
}

Radio.displayName = "Radio";

export default RadioGroup;
`;export{e as default};