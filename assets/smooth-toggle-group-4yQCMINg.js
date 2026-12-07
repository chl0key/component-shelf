var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/toggle-group), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-toggle-group.tsx; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and the focus-ring, overlay-surface and state-transition utilities became smooth-* classes; both are defined in src/vendor/smoothui.css; imports point at sibling smooth-* folders and registry/smooth-lib.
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

import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";
import Toggle from "../smooth-toggle/smooth-toggle";

export type ToggleGroupRootProps = ComponentProps<
  typeof ToggleGroupPrimitive
> & {
  className?: string;
  children?: ReactNode;
  /**
   * When \`"single"\`, only one item can be pressed (maps to \`multiple={false}\`).
   * When \`"multiple"\`, many items can be pressed.
   */
  type?: "single" | "multiple";
};

export type ToggleGroupItemProps = {
  "aria-label"?: string;
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  value: string;
};

/** Convenience alias for AutoTypeTable */
export type ToggleGroupProps = ToggleGroupRootProps;

/**
 * SmoothUI Toggle Group — Base UI twin (default).
 * Segmented-control look; nest Toggle / ToggleGroupItem children.
 */
const ToggleGroupRoot = ({
  className,
  children,
  multiple,
  type,
  ...props
}: ToggleGroupRootProps) => {
  const isMultiple = multiple ?? type === "multiple";
  return (
    <ToggleGroupPrimitive
      className={cn(
        "inline-flex items-center justify-center gap-0.5 rounded-lg bg-foreground/10 p-1",
        "data-orientation-vertical:flex-col",
        className
      )}
      data-slot="toggle-group"
      multiple={isMultiple}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive>
  );
};

const ToggleGroupItem = ({
  className,
  children,
  ...props
}: ToggleGroupItemProps) => (
  <Toggle
    className={cn(
      "h-8 shrink-0 rounded-md border-transparent bg-transparent px-2.5 shadow-none",
      "hover:bg-muted/80",
      // Dark: lift the chip with foreground tint; \`bg-background\`/\`bg-[var(--color-input,var(--border))]\` look sunken on stage
      "data-pressed:bg-background data-pressed:text-foreground data-pressed:shadow-sm dark:data-pressed:bg-foreground/15",
      className
    )}
    {...props}
  >
    {children}
  </Toggle>
);

export { ToggleGroupItem, ToggleGroupRoot };

export default ToggleGroupRoot;
`;export{e as default};