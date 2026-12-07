var e=`"use client";
// From RareUI (https://github.com/Codewithswappy/rareui/blob/main/components/rareui/LoadingSpinner/LoadingSpinner.tsx), MIT. Copyright (c) 2025 Swapnil Kalambe (RareUI).
// Adapted for Chloe's component shelf: framer-motion to motion/react, neutral/black/white swapped for border/foreground/muted tokens, label made a prop.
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

import { motion, type Transition } from "motion/react";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  className?: string;
  label?: string;
}

const spinTransition: Transition = {
  repeat: Infinity,
  ease: "linear",
  duration: 1, // continuous spin
};

const ARC = "M 16.25 9 C 16.25 10.07 16.018 11.086 15.602 12 C 15.163 12.965 14.518 13.817 13.724 14.5";

export default function LoadingSpinner({ className, label = "Loading..." }: LoadingSpinnerProps) {
  return (
    <div className={cn("flex items-center gap-3", className)} role="status">
      <div className="relative flex h-6 w-6 items-center justify-center">
        <svg viewBox="0 0 18 18" className="absolute h-full w-full text-border" aria-hidden="true">
          <path
            d="M 9 16.25 C 4.996 16.25 1.75 13.004 1.75 9 C 1.75 4.996 4.996 1.75 9 1.75 C 13.004 1.75 16.25 4.996 16.25 9 C 16.25 13.004 13.004 16.25 9 16.25 Z"
            fill="transparent"
            strokeWidth="2"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Rotating segment */}
        <motion.div className="absolute h-full w-full" animate={{ rotate: 360 }} transition={spinTransition}>
          <svg viewBox="0 0 18 18" className="absolute top-0 left-0 h-full w-full text-foreground" aria-hidden="true">
            <path d={ARC} fill="transparent" strokeWidth="2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg
            viewBox="0 0 18 18"
            className="absolute top-0 left-0 h-full w-full text-foreground opacity-60 blur-[2px]"
            aria-hidden="true"
          >
            <path d={ARC} fill="transparent" strokeWidth="2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>

      <div className="relative overflow-hidden rounded-full">
        <motion.span
          className="block bg-linear-to-r from-foreground via-muted-foreground to-foreground bg-clip-text font-sans text-sm font-medium text-transparent"
          initial={{ backgroundPosition: "200% 0" }}
          animate={{ backgroundPosition: "-200% 0" }}
          transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
          style={{ backgroundSize: "200% auto" }}
        >
          {label}
        </motion.span>
      </div>
    </div>
  );
}

export { LoadingSpinner };
`;export{e as default};