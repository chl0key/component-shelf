var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/empty), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-empty.tsx; code unchanged.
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

export interface EmptyProps extends Omit<ComponentProps<"div">, "title"> {
  /** Optional action (button / link) below the copy */
  action?: ReactNode;
  /** Supporting sentence */
  description?: ReactNode;
  /** Optional illustration or icon above the title */
  icon?: ReactNode;
  /** Primary empty-state heading */
  title: ReactNode;
}

/**
 * SmoothUI Empty — first-run / no-results state. SmoothUI-owned.
 */
export default function Empty({
  action,
  className,
  description,
  icon,
  title,
  ...props
}: EmptyProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center gap-3 px-6 py-12 text-center",
        className
      )}
      data-slot="empty"
      {...props}
    >
      {icon ? (
        <div
          aria-hidden
          className="mb-1 flex size-12 items-center justify-center rounded-full bg-foreground/5 text-muted-foreground [&_svg]:size-5"
          data-slot="empty-icon"
        >
          {icon}
        </div>
      ) : null}
      <div className="flex max-w-sm flex-col gap-1.5">
        <h3
          className="font-medium text-base text-foreground leading-snug"
          data-slot="empty-title"
        >
          {title}
        </h3>
        {description ? (
          <p
            className="text-muted-foreground text-sm leading-relaxed"
            data-slot="empty-description"
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <div className="mt-1" data-slot="empty-action">
          {action}
        </div>
      ) : null}
    </div>
  );
}
`;export{e as default};