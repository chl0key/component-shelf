var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/field), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-field.tsx; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and the focus-ring, overlay-surface and state-transition utilities became smooth-* classes; both are defined in src/vendor/smoothui.css.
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

import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

export type FieldProps = ComponentProps<typeof FieldPrimitive.Root>;
export type FieldLabelProps = ComponentProps<typeof FieldPrimitive.Label>;
export type FieldDescriptionProps = ComponentProps<
  typeof FieldPrimitive.Description
>;
export type FieldErrorProps = ComponentProps<typeof FieldPrimitive.Error>;
export type FieldControlProps = ComponentProps<typeof FieldPrimitive.Control>;

/**
 * SmoothUI Field — Base UI compound (no Radix twin).
 * Groups label, description, control, and error for accessible forms.
 */
const Field = ({ className, ...props }: FieldProps) => (
  <FieldPrimitive.Root
    className={cn("flex w-full flex-col gap-1.5", className)}
    data-slot="field"
    {...props}
  />
);

const FieldLabel = ({ className, ...props }: FieldLabelProps) => (
  <FieldPrimitive.Label
    className={cn(
      "font-medium text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:text-muted-foreground",
      className
    )}
    data-slot="field-label"
    {...props}
  />
);

const FieldDescription = ({ className, ...props }: FieldDescriptionProps) => (
  <FieldPrimitive.Description
    className={cn("text-muted-foreground text-sm", className)}
    data-slot="field-description"
    {...props}
  />
);

const FieldError = ({ className, ...props }: FieldErrorProps) => (
  <FieldPrimitive.Error
    className={cn("text-[var(--color-destructive,oklch(0.577_0.245_27.325))] text-sm", className)}
    data-slot="field-error"
    {...props}
  />
);

const FieldControl = ({ className, ...props }: FieldControlProps) => (
  <FieldPrimitive.Control
    className={cn(
      "smooth-state-transition smooth-focus-ring flex h-9 w-full rounded-md border border-foreground/25 bg-background px-3 text-sm shadow-xs outline-none placeholder:text-muted-foreground/60 focus-visible:border-ring disabled:cursor-not-allowed disabled:border-foreground/20 disabled:bg-muted disabled:text-muted-foreground disabled:placeholder:text-muted-foreground/70 aria-invalid:border-[var(--color-destructive,oklch(0.577_0.245_27.325))] aria-invalid:ring-[var(--color-destructive,oklch(0.577_0.245_27.325))]/20 dark:aria-invalid:ring-[var(--color-destructive,oklch(0.577_0.245_27.325))]/40",
      className
    )}
    data-slot="field-control"
    {...props}
  />
);

export { FieldControl, FieldDescription, FieldError, FieldLabel };

export default Field;
`;export{e as default};