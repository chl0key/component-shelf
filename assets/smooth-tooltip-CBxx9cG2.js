var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/primitives/tooltip), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-tooltip.tsx; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and the focus-ring, overlay-surface and state-transition utilities became smooth-* classes; both are defined in src/vendor/smoothui.css.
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

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { cn } from "@/lib/utils";
import {
  type ComponentProps,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useState,
} from "react";

const DEFAULT_DELAY = 400;

export interface TooltipProps {
  /** Trigger element */
  children: ReactNode;
  /** Additional CSS class names for the tooltip content */
  className?: string;
  /** Tooltip label / content */
  content: ReactNode;
  /** Hover open delay in ms */
  delay?: number;
  /** Callback when the open state changes */
  onOpenChange?: (open: boolean) => void;
  /** Controlled open state */
  open?: boolean;
  /** Preferred side of the trigger */
  side?: "top" | "right" | "bottom" | "left";
  /** Distance in px from the trigger */
  sideOffset?: number;
}

export interface TooltipContentProps {
  /** Tooltip label / content */
  children?: ReactNode;
  /** Additional CSS class names */
  className?: string;
  /** Preferred side of the trigger */
  side?: "top" | "right" | "bottom" | "left";
  /** Distance in px from the trigger */
  sideOffset?: number;
}

const POPUP_CLASS =
  "origin-[var(--transform-origin)] rounded-md border smooth-overlay-surface bg-[var(--color-popover,var(--background))] px-3 py-1.5 text-[var(--color-popover-foreground,var(--foreground))] text-xs outline-none transition-[opacity,transform] duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0";

type TriggerComponent = (props: {
  children?: ReactNode;
  delay?: number;
  render?: ReactElement;
}) => ReactElement | null;

const renderTrigger = (
  Trigger: TriggerComponent,
  trigger: ReactNode,
  delay?: number
) => {
  if (isValidElement(trigger)) {
    return <Trigger delay={delay} render={trigger as ReactElement} />;
  }
  return <Trigger delay={delay}>{trigger}</Trigger>;
};

export const TooltipProvider = ({
  delay = DEFAULT_DELAY,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Provider>) => (
  <TooltipPrimitive.Provider delay={delay} {...props} />
);

export const TooltipTrigger = TooltipPrimitive.Trigger;

/**
 * Tooltip content — Portal + Positioner + Popup.
 * CSS enter/exit via Base UI starting/ending styles (no Motion — Popup
 * must receive Base UI's open styles or it stays \`display: none\`).
 */
export const TooltipContent = ({
  className,
  side = "top",
  sideOffset = 4,
  children,
}: TooltipContentProps) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Positioner
      className="z-50 outline-none"
      data-slot="tooltip-positioner"
      side={side}
      sideOffset={sideOffset}
    >
      <TooltipPrimitive.Popup
        className={cn(POPUP_CLASS, className)}
        data-slot="tooltip-content"
      >
        {children}
      </TooltipPrimitive.Popup>
    </TooltipPrimitive.Positioner>
  </TooltipPrimitive.Portal>
);

/**
 * SmoothUI Tooltip — Base UI twin (default).
 * Convenience wraps Provider + Root + Trigger + Content.
 */
export default function Tooltip({
  children,
  content,
  side = "top",
  sideOffset = 4,
  delay = DEFAULT_DELAY,
  className,
  open,
  onOpenChange,
}: TooltipProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const handleOpenChange = (next: boolean) => {
    if (!isControlled) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  return (
    <TooltipProvider delay={delay}>
      <TooltipPrimitive.Root onOpenChange={handleOpenChange} open={isOpen}>
        {renderTrigger(TooltipPrimitive.Trigger, children, delay)}
        <TooltipContent
          className={className}
          side={side}
          sideOffset={sideOffset}
        >
          {content}
        </TooltipContent>
      </TooltipPrimitive.Root>
    </TooltipProvider>
  );
}
`;export{e as default};