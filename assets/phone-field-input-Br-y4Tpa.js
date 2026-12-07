var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/inputs/phone-field-input.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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
  type ChangeEvent,
  type ComponentPropsWithoutRef,
} from "react";

import { cn } from "@/lib/utils";

export type PhoneFieldInputProps = Readonly<
  {
    label?: string;
    hint?: string;
    error?: boolean;
    errorMessage?: string;
    dialCode?: string;
    containerClassName?: string;
  } & Omit<ComponentPropsWithoutRef<"input">, "size" | "type" | "onChange">
> & {
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
};

function formatPhoneDisplay(raw: string, dialCode: string): string {
  const digits = raw.replace(/\\D/g, "").slice(0, 15);
  if (dialCode.replace(/\\s/g, "") !== "+1") return digits;
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) {
    return \`(\${digits.slice(0, 3)}) \${digits.slice(3)}\`;
  }
  return \`(\${digits.slice(0, 3)}) \${digits.slice(3, 6)}-\${digits.slice(6)}\`;
}

function digitsOnly(raw: string): string {
  return raw.replace(/\\D/g, "").slice(0, 15);
}

export const PhoneFieldInput = forwardRef<
  HTMLInputElement,
  PhoneFieldInputProps
>(function PhoneFieldInput(
  {
    className,
    containerClassName,
    id,
    label = "Phone number",
    hint = "We will send a verification code by SMS.",
    error = false,
    errorMessage = "Enter a valid phone number.",
    dialCode = "+1",
    disabled,
    required,
    value,
    defaultValue = "",
    autoComplete = "tel-national",
    onChange,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = \`\${inputId}-hint\`;
  const errorId = \`\${inputId}-error\`;

  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(() =>
    digitsOnly(String(defaultValue)),
  );
  const display = isControlled
    ? formatPhoneDisplay(String(value), dialCode)
    : formatPhoneDisplay(internal, dialCode);

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const nextRaw = digitsOnly(event.target.value);
      if (!isControlled) setInternal(nextRaw);
      onChange?.(nextRaw, event);
    },
    [isControlled, onChange],
  );

  return (
    <div
      data-slot="phone-field-input"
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
        <span
          aria-hidden
          className={cn(
            "flex shrink-0 items-center border-r border-border bg-muted px-3 font-mono text-sm text-muted-foreground",
            disabled && "text-muted-foreground",
          )}
        >
          {dialCode}
        </span>

        <input
          ref={ref}
          id={inputId}
          type="tel"
          inputMode="tel"
          autoComplete={autoComplete}
          disabled={disabled}
          required={required}
          value={display}
          aria-invalid={error || undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          placeholder="(555) 000-0000"
          onChange={handleChange}
          className={cn(
            "h-10 min-w-0 flex-1 bg-transparent px-3.5 font-sans text-sm text-foreground ring-0 outline-none placeholder:text-muted-foreground focus:ring-0 disabled:cursor-not-allowed disabled:text-muted-foreground",
            className,
          )}
          {...props}
        />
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

PhoneFieldInput.displayName = "PhoneFieldInput";
`;export{e as default};