var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SlidePagination.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: framer-motion imports now use motion/react, EasyUI theme tokens mapped to shelf tokens, helper files copied into this folder.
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

import React, { useState, useId } from 'react';
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from "@/lib/utils";
import { motionTransitions } from "./motion-tokens";

export interface SlidePaginationProps {
  /** Total number of pages */
  pageCount: number;
  /** Currently active page (controlled) */
  page?: number;
  /** Default active page (uncontrolled) */
  defaultPage?: number;
  /** Visible sibling count (pages shown around the current one) */
  siblingCount?: number;
  /** Page change callback */
  onChange?: (page: number) => void;
  /** Show previous / next buttons */
  showControls?: boolean;
  className?: string;
}

/**
 * SlidePagination — Active indicator slides between pages rather than
 * instantly switching. The active background uses framer-motion's shared
 * layoutId so the indicator visibly travels from one item to the next.
 *
 * Items collapse/expand via AnimatePresence so the visible set stays
 * focused on the current page and its siblings.
 */
export const SlidePagination: React.FC<SlidePaginationProps> = ({
  pageCount,
  page: controlledPage,
  defaultPage = 1,
  siblingCount = 1,
  onChange,
  showControls = true,
  className,
}) => {
  const [internalPage, setInternalPage] = useState<number>(
    Math.min(Math.max(1, defaultPage), pageCount)
  );
  const isControlled = controlledPage !== undefined;
  const current = isControlled ? controlledPage : internalPage;
  const layoutId = useId();

  const setCurrent = (next: number) => {
    const clamped = Math.min(Math.max(1, next), pageCount);
    if (!isControlled) setInternalPage(clamped);
    onChange?.(clamped);
  };

  // Build the page range with ellipsis.
  const range = (): (number | '…')[] => {
    const totalNumbers = siblingCount * 2 + 5; // siblings + first + last + current + 2 ellipsis
    if (pageCount <= totalNumbers) {
      return Array.from({ length: pageCount }, (_, i) => i + 1);
    }

    const left = Math.max(current - siblingCount, 1);
    const right = Math.min(current + siblingCount, pageCount);

    const showLeftEllipsis = left > 2;
    const showRightEllipsis = right < pageCount - 1;

    const items: (number | '…')[] = [];

    if (!showLeftEllipsis && showRightEllipsis) {
      const leftRange = Array.from({ length: 3 + siblingCount * 2 }, (_, i) => i + 1);
      items.push(...leftRange, '…', pageCount);
    } else if (showLeftEllipsis && !showRightEllipsis) {
      const rightRange = Array.from(
        { length: 3 + siblingCount * 2 },
        (_, i) => pageCount - (3 + siblingCount * 2) + i + 1
      );
      items.push(1, '…', ...rightRange);
    } else if (showLeftEllipsis && showRightEllipsis) {
      items.push(1, '…', ...Array.from({ length: siblingCount * 2 + 1 }, (_, i) => left + i), '…', pageCount);
    }

    return items;
  };

  const pages = range();

  return (
    <nav
      aria-label="Pagination"
      className={cn(
        'inline-flex items-center gap-1 select-none',
        className
      )}
    >
      {showControls && (
        <button
          type="button"
          aria-label="Previous page"
          disabled={current <= 1}
          onClick={() => setCurrent(current - 1)}
          className={cn(
            'w-8 h-8 inline-flex items-center justify-center rounded-md border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] hover:border-[var(--border)] transition-colors outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:outline-offset-1 cursor-pointer',
            current <= 1 && 'opacity-30 cursor-not-allowed hover:bg-transparent hover:text-[var(--muted-foreground)]'
          )}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
      )}

      <ul className="flex items-center gap-1">
        {pages.map((p, idx) => {
          if (p === '…') {
            return (
              <li
                key={\`ellipsis-\${idx}\`}
                className="w-8 h-8 inline-flex items-center justify-center text-[var(--muted-foreground)] text-xs"
                aria-hidden="true"
              >
                …
              </li>
            );
          }

          const isActive = p === current;
          return (
            <li key={p}>
              <button
                type="button"
                aria-current={isActive ? 'page' : undefined}
                aria-label={\`Page \${p}\`}
                onClick={() => setCurrent(p)}
                className={cn(
                  'relative w-8 h-8 inline-flex items-center justify-center rounded-md text-xs font-medium transition-colors outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:outline-offset-1 cursor-pointer',
                  isActive
                    ? 'text-[var(--background)]'
                    : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={\`slide-pagination-indicator-\${layoutId}\`}
                    className="absolute inset-0 rounded-md bg-[var(--foreground)] border border-[var(--foreground)] shadow-xs"
                    transition={motionTransitions.springSnappy}
                  />
                )}
                <span className="relative z-10">{p}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {showControls && (
        <button
          type="button"
          aria-label="Next page"
          disabled={current >= pageCount}
          onClick={() => setCurrent(current + 1)}
          className={cn(
            'w-8 h-8 inline-flex items-center justify-center rounded-md border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] hover:border-[var(--border)] transition-colors outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:outline-offset-1 cursor-pointer',
            current >= pageCount && 'opacity-30 cursor-not-allowed hover:bg-transparent hover:text-[var(--muted-foreground)]'
          )}
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      )}
    </nav>
  );
};
`;export{e as default};