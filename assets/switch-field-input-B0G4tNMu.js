var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/inputs/switch-field-input.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import {
  forwardRef,
  useCallback,
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
} from "react";

import { cn } from "@/lib/utils";

export type SwitchFieldInputProps = Readonly<
  {
    label?: string;
    hint?: string;
    error?: boolean;
    errorMessage?: string;
    containerClassName?: string;
    onCheckedChange?: (checked: boolean) => void;
  } & Omit<
    ComponentPropsWithoutRef<"button">,
    "size" | "type" | "role" | "onChange" | "defaultChecked"
  >
> & {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  required?: boolean;
  name?: string;
};

export const SwitchFieldInput = forwardRef<
  HTMLButtonElement,
  SwitchFieldInputProps
>(function SwitchFieldInput(
  {
    className,
    containerClassName,
    id,
    label = "Email notifications",
    hint = "Receive product updates and release notes.",
    error = false,
    errorMessage = "This setting is required.",
    disabled = false,
    required,
    checked,
    defaultChecked = false,
    name,
    onCheckedChange,
    onClick,
    onKeyDown,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const switchId = id ?? generatedId;
  const hintId = \`\${switchId}-hint\`;
  const errorId = \`\${switchId}-error\`;

  const isControlled = checked !== undefined;
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = isControlled ? checked : internal;

  const toggle = useCallback(() => {
    if (disabled) return;
    const next = !isOn;
    if (!isControlled) setInternal(next);
    onCheckedChange?.(next);
  }, [disabled, isControlled, isOn, onCheckedChange]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || disabled) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    },
    [disabled, onKeyDown, toggle],
  );

  return (
    <div
      data-slot="switch-field-input"
      data-error={error || undefined}
      data-checked={isOn || undefined}
      className={cn("w-full max-w-sm font-sans", containerClassName)}
    >
      {name || required ? (
        <input
          type="checkbox"
          name={name}
          value="on"
          checked={isOn}
          required={required}
          disabled={disabled}
          tabIndex={-1}
          aria-hidden
          onChange={() => undefined}
          onInvalid={(event) => {
            event.preventDefault();
            event.currentTarget.parentElement
              ?.querySelector<HTMLButtonElement>('[role="switch"]')
              ?.focus();
          }}
          className="sr-only"
        />
      ) : null}

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p
            id={\`\${switchId}-label\`}
            className="text-sm font-medium text-foreground"
          >
            {label}
            {required ? (
              <span className="ml-0.5 text-rose-500" aria-hidden>
                *
              </span>
            ) : null}
          </p>
          {hint ? (
            <p id={hintId} className="mt-0.5 text-xs text-muted-foreground">
              {hint}
            </p>
          ) : null}
        </div>

        <button
          ref={ref}
          id={switchId}
          type="button"
          role="switch"
          disabled={disabled}
          aria-checked={isOn}
          aria-required={required || undefined}
          aria-invalid={error || undefined}
          aria-labelledby={\`\${switchId}-label\`}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          onClick={(event) => {
            onClick?.(event);
            if (!event.defaultPrevented) toggle();
          }}
          onKeyDown={handleKeyDown}
          className={cn(
            "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 ring-0 transition-[background-color,border-color] duration-200 outline-none focus:ring-0 disabled:cursor-not-allowed disabled:opacity-50",
            isOn
              ? "border-neutral-900 bg-neutral-900"
              : "border-border bg-muted",
            error && !isOn && "border-rose-300 bg-rose-50",
            className,
          )}
          {...props}
        >
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute top-0.5 left-0.5 size-4 rounded-full bg-background transition-transform duration-200",
              isOn && "translate-x-5",
            )}
          />
        </button>
      </div>

      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-rose-600">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
});

SwitchFieldInput.displayName = "SwitchFieldInput";
`;export{e as default};