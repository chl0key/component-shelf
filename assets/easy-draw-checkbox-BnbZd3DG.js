var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/DrawCheckbox.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import React, { forwardRef, useId, useState } from 'react';
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { motionTransitions } from "./motion-tokens";

export interface DrawCheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
  description?: string;
  /** Indeterminate visual state */
  indeterminate?: boolean;
}

/**
 * DrawCheckbox — The checkmark draws itself (path length animation) and
 * settles with a tiny overshoot. The box also springs from 0.9 -> 1.02 -> 1.0
 * for a tactile "snap" feel.
 */
export const DrawCheckbox = forwardRef<HTMLInputElement, DrawCheckboxProps>(
  (
    {
      className,
      label,
      description,
      checked,
      defaultChecked,
      disabled,
      indeterminate = false,
      id,
      onChange,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const [isChecked, setIsChecked] = useState(defaultChecked || false);

    const isControlled = checked !== undefined;
    const currentChecked = isControlled ? checked : isChecked;
    const showCheck = currentChecked || indeterminate;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setIsChecked(e.target.checked);
      onChange?.(e);
    };

    return (
      <div
        className={cn(
          'flex items-start gap-2.5 select-none',
          disabled && 'opacity-30 cursor-not-allowed',
          className
        )}
      >
        <div className="relative flex items-center justify-center mt-0.5">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            checked={currentChecked}
            disabled={disabled}
            onChange={handleChange}
            className="peer sr-only"
            {...props}
          />

          {/* Box: a tiny "pop" via scale 0.9 -> 1.04 -> 1.0 when checked */}
          <motion.div
            onClick={() => {
              if (disabled) return;
              const input = document.getElementById(inputId) as HTMLInputElement | null;
              input?.click();
            }}
            initial={false}
            animate={{
              scale: showCheck ? [0.9, 1.04, 1] : 1,
              backgroundColor: showCheck ? 'var(--foreground)' : 'var(--muted)',
              borderColor: showCheck ? 'var(--foreground)' : 'var(--border)',
            }}
            transition={{
              // Use a keyframed spring-like array for the "settle" overshoot.
              duration: 0.32,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="w-4 h-4 rounded-[4px] border flex items-center justify-center cursor-pointer outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:outline-offset-1"
            style={{ borderColor: showCheck ? 'var(--foreground)' : 'var(--border)' }}
          >
            {/* Path-draw checkmark with overshoot on stroke-dashoffset */}
            {currentChecked && !indeterminate && (
              <motion.svg
                viewBox="0 0 16 16"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-black dark:text-white stroke-black dark:stroke-white"
                initial={{ pathLength: 0, scale: 0.6, opacity: 0 }}
                animate={{
                  pathLength: 1,
                  scale: [0.6, 1.18, 1], // tiny overshoot
                  opacity: 1,
                }}
                transition={{
                  pathLength: { duration: 0.28, ease: [0.65, 0, 0.35, 1] },
                  scale: { duration: 0.36, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.12 },
                }}
              >
                <motion.path
                  d="M3.5 8.5 L6.5 11.5 L12.5 5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 0.28,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                />
              </motion.svg>
            )}

            {/* Indeterminate: a centered bar that draws from left to right */}
            {indeterminate && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={motionTransitions.springSnappy}
                style={{ transformOrigin: 'left center' }}
                className="w-2.5 h-[2px] rounded-full bg-black dark:bg-white"
              />
            )}
          </motion.div>
        </div>

        {(label || description) && (
          <label
            htmlFor={inputId}
            className={cn('cursor-pointer text-left', disabled && 'cursor-not-allowed')}
          >
            {label && (
              <div className="text-xs font-medium text-[var(--foreground)] leading-tight">
                {label}
              </div>
            )}
            {description && (
              <div className="text-[11px] text-[var(--muted-foreground)] mt-0.5 leading-relaxed">
                {description}
              </div>
            )}
          </label>
        )}
      </div>
    );
  }
);

DrawCheckbox.displayName = 'DrawCheckbox';
`;export{e as default};