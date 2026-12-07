var e=`"use client";
// From RareUI (https://github.com/Codewithswappy/rareui/blob/main/components/rareui/RetroPixelButton/RetroPixelButton.tsx), MIT. Copyright (c) 2025 Swapnil Kalambe (RareUI).
// Adapted for Chloe's component shelf: framer-motion to motion/react, className now applied, dark neutral fill swapped for the background token, props typed for motion.button.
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

import React, { useState } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

interface RetroPixelButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children?: React.ReactNode;
  className?: string;
  pixelColor?: string; // colour of the moving pixel block
  baseColor?: string; // button background
  textColor?: string;
}

export default function RetroPixelButton({
  children = "TRY FOR FREE",
  className,
  pixelColor = "orange",
  baseColor, // optional override, otherwise uses theme colours
  textColor, // optional override
  ...props
}: RetroPixelButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      className={cn(
        "group relative flex h-16 cursor-pointer items-center overflow-hidden rounded-lg border border-orange-300 bg-background px-8 font-mono font-medium text-foreground shadow-sm transition-colors hover:shadow-md",
        className
      )}
      whileTap={{ scale: 0.98 }}
      style={{ backgroundColor: baseColor, color: textColor }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {/* Sliding icon block */}
      <motion.div
        className="absolute top-1 bottom-1 left-1 z-10 flex items-center justify-center overflow-hidden rounded"
        style={{ backgroundColor: pixelColor }}
        animate={{ width: isHovered ? "97%" : "55px" }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        <motion.div className="absolute right-0 flex h-full w-16 items-center justify-center">
          <motion.svg
            animate={{ rotate: isHovered ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            width="40"
            height="40"
            viewBox="0 0 16 34"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white"
            aria-hidden="true"
          >
            <rect x="7" y="6" width="5" height="5" />
            <rect x="11" y="10" width="5" height="5" />
            <rect x="15" y="14" width="5" height="5" />
            <rect x="11" y="18" width="5" height="5" />
            <rect x="7" y="22" width="5" height="5" />
          </motion.svg>
        </motion.div>
      </motion.div>

      {/* Text label */}
      <motion.div
        className="relative z-20 w-full text-center whitespace-nowrap"
        initial={{ paddingLeft: 64, paddingRight: 0 }}
        animate={{
          paddingLeft: isHovered ? 0 : 64,
          paddingRight: isHovered ? 64 : 0,
          opacity: [1, 0.5, 1], // subtle blink while the block slides
          filter: ["blur(0px)", "blur(2px)", "blur(0px)"],
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 25,
          mass: 1,
          paddingLeft: { duration: 0.4 },
          paddingRight: { duration: 0.4 },
          opacity: { duration: 0.3, times: [0, 0.5, 1] },
          filter: { duration: 0.3, times: [0, 0.5, 1] },
        }}
        style={{ color: isHovered ? "#ffffff" : undefined }}
      >
        {children}
      </motion.div>
    </motion.button>
  );
}

export { RetroPixelButton };
`;export{e as default};