var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/input), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-input.tsx; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and the focus-ring, overlay-surface and state-transition utilities became smooth-* classes; both are defined in src/vendor/smoothui.css.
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

import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

export type InputProps = Omit<
  ComponentProps<typeof InputPrimitive>,
  "className"
> & {
  /** Optional CSS class names */
  className?: string;
};

/** Same surface as \`FieldControl\` so the two are visually interchangeable. */
const INPUT_CLASS =
  "flex h-9 w-full min-w-0 rounded-md border border-foreground/25 bg-background px-3 text-base md:text-sm shadow-xs outline-none smooth-state-transition file:border-0 file:bg-transparent file:font-medium file:text-sm placeholder:text-muted-foreground/60 focus-visible:border-ring smooth-focus-ring disabled:cursor-not-allowed disabled:border-foreground/20 disabled:bg-muted disabled:text-muted-foreground disabled:placeholder:text-muted-foreground/70 aria-invalid:border-[var(--color-destructive,oklch(0.577_0.245_27.325))] aria-invalid:ring-[var(--color-destructive,oklch(0.577_0.245_27.325))]/20 dark:aria-invalid:ring-[var(--color-destructive,oklch(0.577_0.245_27.325))]/40";

/**
 * SmoothUI Input — Base UI primitive (no Radix twin; Radix has no Input).
 * Works standalone and automatically inside \`Field\` (label, description, error).
 */
const Input = ({ className, type = "text", ...props }: InputProps) => (
  <InputPrimitive
    className={cn(INPUT_CLASS, className)}
    data-slot="input"
    type={type}
    {...props}
  />
);

export default Input;
`;export{e as default};