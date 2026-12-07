var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/alert), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-alert.tsx; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and the focus-ring, overlay-surface and state-transition utilities became smooth-* classes; both are defined in src/vendor/smoothui.css.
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
import type { ComponentProps, ReactNode } from "react";

export type AlertVariant = "info" | "success" | "warning" | "destructive";

export interface AlertProps extends Omit<ComponentProps<"div">, "title"> {
  /** Body copy under the title */
  children?: ReactNode;
  /** Optional leading icon */
  icon?: ReactNode;
  /** Bold heading line */
  title?: ReactNode;
  /** Semantic tone */
  variant?: AlertVariant;
}

const VARIANT_CLASS: Record<AlertVariant, string> = {
  destructive:
    "border-[var(--color-destructive,oklch(0.577_0.245_27.325))]/30 bg-[var(--color-destructive,oklch(0.577_0.245_27.325))]/10 text-[var(--color-destructive,oklch(0.577_0.245_27.325))] dark:border-[var(--color-destructive,oklch(0.577_0.245_27.325))]/40",
  info: "border-foreground/15 bg-foreground/5 text-foreground",
  success:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
  warning:
    "border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-300",
};

/**
 * SmoothUI Alert — inline page/form notice (not a dialog). SmoothUI-owned.
 */
export default function Alert({
  children,
  className,
  icon,
  title,
  variant = "info",
  ...props
}: AlertProps) {
  return (
    <div
      className={cn(
        "relative flex w-full gap-3 rounded-lg border px-4 py-3 text-sm",
        VARIANT_CLASS[variant],
        className
      )}
      data-slot="alert"
      data-variant={variant}
      role="alert"
      {...props}
    >
      {icon ? (
        <span
          aria-hidden
          className="mt-0.5 shrink-0 [&_svg]:size-4"
          data-slot="alert-icon"
        >
          {icon}
        </span>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title ? (
          <div className="font-medium leading-none" data-slot="alert-title">
            {title}
          </div>
        ) : null}
        {children ? (
          <div
            className="text-current/80 leading-relaxed [&_a]:underline"
            data-slot="alert-description"
          >
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
}
`;export{e as default};