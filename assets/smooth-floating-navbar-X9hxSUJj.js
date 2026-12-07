var e=`"use client";

// From SmoothUI (https://smoothui.dev/docs/components/floating-navbar), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: main file renamed to smooth-floating-navbar.tsx; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and the focus-ring, overlay-surface and state-transition utilities became smooth-* classes; both are defined in src/vendor/smoothui.css; imports point at sibling smooth-* folders and registry/smooth-lib.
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

import SmoothButton from "../smooth-button/smooth-button";
import { cn } from "@/lib/utils";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { type ReactNode, type RefObject, useId, useState } from "react";

export type FloatingNavbarItem = {
  href?: string;
  icon?: ReactNode;
  id: string;
  label: string;
  onSelect?: () => void;
};

export type FloatingNavbarProps = {
  actions?: ReactNode;
  activeId?: string;
  blur?: boolean;
  className?: string;
  containerRef?: RefObject<HTMLElement | null>;
  hideOnScroll?: boolean;
  items: FloatingNavbarItem[];
  logo?: ReactNode;
  onActiveChange?: (id: string) => void;
  position?: "top" | "bottom";
  scrollThreshold?: number;
};

const DEFAULT_SCROLL_THRESHOLD = 24;
const SHRINK_SCROLL_DISTANCE = 120;
const HIDE_DISTANCE = 16;
const NAV_SPRING = { bounce: 0.1, duration: 0.25, type: "spring" as const };
const HIDE_TRANSITION = {
  duration: 0.25,
  ease: [0.645, 0.045, 0.355, 1] as [number, number, number, number],
};

export default function FloatingNavbar({
  items,
  activeId: controlledActiveId,
  onActiveChange,
  logo,
  actions,
  hideOnScroll = true,
  scrollThreshold = DEFAULT_SCROLL_THRESHOLD,
  blur = true,
  position = "top",
  containerRef,
  className,
}: FloatingNavbarProps) {
  const shouldReduceMotion = useReducedMotion();
  const generatedId = useId();
  const pillLayoutId = \`floating-navbar-pill-\${generatedId}\`;

  const [internalActiveId, setInternalActiveId] = useState(items[0]?.id ?? "");
  const [isHidden, setIsHidden] = useState(false);
  const [isShrunk, setIsShrunk] = useState(false);

  const isControlled = controlledActiveId !== undefined;
  const activeId = isControlled ? controlledActiveId : internalActiveId;

  const { scrollY } = useScroll(
    containerRef
      ? { container: containerRef as RefObject<HTMLElement> }
      : undefined
  );

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? latest;
    const delta = latest - previous;

    setIsShrunk(latest > SHRINK_SCROLL_DISTANCE);

    if (!hideOnScroll || shouldReduceMotion || latest < scrollThreshold) {
      setIsHidden(false);
      return;
    }

    if (delta > 0) {
      setIsHidden(true);
    } else if (delta < 0) {
      setIsHidden(false);
    }
  });

  const handleSelect = (item: FloatingNavbarItem) => {
    if (!isControlled) {
      setInternalActiveId(item.id);
    }
    onActiveChange?.(item.id);
    item.onSelect?.();
  };

  const hiddenOffset = position === "top" ? -HIDE_DISTANCE : HIDE_DISTANCE;

  return (
    <motion.nav
      animate={
        shouldReduceMotion
          ? { opacity: isHidden ? 0 : 1, y: 0 }
          : { opacity: isHidden ? 0 : 1, y: isHidden ? hiddenOffset : 0 }
      }
      aria-label="Primary"
      className={cn(
        "absolute inset-x-0 z-50 mx-auto flex w-fit items-center gap-1 rounded-full border border-foreground/10 bg-background/90 shadow-lg",
        blur && "backdrop-blur-md",
        position === "top" ? "top-4" : "bottom-4",
        isShrunk ? "px-2 py-1.5" : "px-3 py-2",
        className
      )}
      initial={false}
      style={isHidden ? { pointerEvents: "none" } : undefined}
      transition={shouldReduceMotion ? { duration: 0 } : HIDE_TRANSITION}
    >
      {logo ? (
        <div className="flex shrink-0 items-center px-1">{logo}</div>
      ) : null}
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const isActive = item.id === activeId;
          const linkClassName = cn(
            "relative z-10 flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-medium text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-brand,oklch(0.72_0.2_352.53))]",
            isActive
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          );

          return (
            <li className="relative" key={item.id}>
              {item.href ? (
                <a
                  aria-current={isActive ? "page" : undefined}
                  className={linkClassName}
                  href={item.href}
                  onClick={() => handleSelect(item)}
                >
                  {item.icon ? (
                    <span aria-hidden="true">{item.icon}</span>
                  ) : null}
                  {item.label}
                </a>
              ) : (
                <SmoothButton
                  aria-current={isActive ? "page" : undefined}
                  className={cn(linkClassName, "h-auto font-normal")}
                  onClick={() => handleSelect(item)}
                  type="button"
                  variant="ghost"
                >
                  {item.icon ? (
                    <span aria-hidden="true">{item.icon}</span>
                  ) : null}
                  {item.label}
                </SmoothButton>
              )}
              {isActive && (
                <motion.span
                  className="absolute inset-0 rounded-full bg-foreground/10"
                  layoutId={pillLayoutId}
                  transition={shouldReduceMotion ? { duration: 0 } : NAV_SPRING}
                />
              )}
            </li>
          );
        })}
      </ul>
      {actions ? (
        <div className="flex shrink-0 items-center gap-2 pl-1">{actions}</div>
      ) : null}
    </motion.nav>
  );
}
`;export{e as default};