var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/inputs/input-group-field.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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
  useId,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

export type InputGroupFieldProps = Readonly<
  {
    label?: string;
    hint?: string;
    error?: boolean;
    errorMessage?: string;
    prefix?: ReactNode;
    suffix?: ReactNode;
    containerClassName?: string;
  } & Omit<ComponentPropsWithoutRef<"input">, "size">
>;

export const InputGroupField = forwardRef<
  HTMLInputElement,
  InputGroupFieldProps
>(function InputGroupField(
  {
    className,
    containerClassName,
    id,
    label = "Website",
    hint = "Include the path after your domain.",
    error = false,
    errorMessage = "Enter a valid URL.",
    prefix = "https://",
    suffix,
    disabled,
    required,
    type = "text",
    placeholder = "yoursite.com",
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = \`\${inputId}-hint\`;
  const errorId = \`\${inputId}-error\`;

  return (
    <div
      data-slot="input-group-field"
      data-error={error || undefined}
      className={cn("w-full max-w-sm font-sans", containerClassName)}
    >
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-medium text-foreground"
      >
        {label}
        {required ? (
          <span className="ml-0.5 text-rose-500" aria-hidden>
            *
          </span>
        ) : null}
      </label>

      <div
        className={cn(
          "flex overflow-hidden rounded-lg border bg-background transition-[border-color] duration-200",
          error
            ? "border-rose-300 focus-within:border-rose-400"
            : "border-border focus-within:border-neutral-900",
          disabled && "bg-muted",
        )}
      >
        {prefix ? (
          <span
            aria-hidden
            className={cn(
              "flex shrink-0 items-center border-r border-border bg-muted px-3 font-mono text-sm text-muted-foreground",
              disabled && "text-muted-foreground",
            )}
          >
            {prefix}
          </span>
        ) : null}

        <input
          ref={ref}
          id={inputId}
          type={type}
          disabled={disabled}
          required={required}
          placeholder={placeholder}
          aria-invalid={error || undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={cn(
            "h-10 min-w-0 flex-1 bg-transparent px-3.5 font-sans text-sm text-foreground ring-0 outline-none placeholder:text-muted-foreground focus:ring-0 disabled:cursor-not-allowed disabled:text-muted-foreground",
            className,
          )}
          {...props}
        />

        {suffix ? (
          <span
            aria-hidden
            className={cn(
              "flex shrink-0 items-center border-l border-border bg-muted px-3 text-sm text-muted-foreground",
              disabled && "text-muted-foreground",
            )}
          >
            {suffix}
          </span>
        ) : null}
      </div>

      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-rose-600">
          {errorMessage}
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1.5 text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
});

InputGroupField.displayName = "InputGroupField";
`;export{e as default};