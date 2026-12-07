var e=`"use client";
// From RareUI (https://github.com/Codewithswappy/rareui/blob/main/components/rareui/MagneticScatterText/MagneticScatterText.tsx), MIT. Copyright (c) 2025 Swapnil Kalambe (RareUI).
// Adapted for Chloe's component shelf: framer-motion to motion/react, black/white text swapped for the foreground token.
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

import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "motion/react";
import { cn } from "@/lib/utils";

interface MagneticScatterTextProps {
  text: string;
  className?: string;
  trigger?: boolean;
}

export const MagneticScatterText: React.FC<MagneticScatterTextProps> = ({ text, className, trigger = true }) => {
  const controls = useAnimation();
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    controls.start(trigger ? "visible" : "hidden");
  }, [trigger, controls]);

  useEffect(() => {
    controls.start(isHovering ? "scatter" : "visible");
  }, [isHovering, controls]);

  const letters = text.split("");

  // Deterministic random for consistent scattering based on index
  const getRandom = (index: number) => {
    const seed = index * 42;
    const x = Math.sin(seed) * 100; // -100 to 100
    const y = Math.cos(seed) * 100; // -100 to 100
    const rotate = Math.sin(seed * 2) * 180; // -180 to 180
    return { x, y, rotate };
  };

  return (
    <motion.div
      className={cn("flex cursor-default select-none", className)}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {letters.map((letter, index) => {
        const randoms = getRandom(index);
        return (
          <motion.span
            key={index}
            className="inline-block font-sans font-bold text-foreground"
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { x: randoms.x * 5, y: randoms.y * 5, rotate: randoms.rotate, opacity: 0, scale: 0.5 },
              visible: {
                x: 0,
                y: 0,
                rotate: 0,
                opacity: 1,
                scale: 1,
                transition: { type: "spring", damping: 12, stiffness: 80, mass: 0.8, delay: index * 0.02 },
              },
              scatter: {
                x: randoms.x * 0.5, // slight scatter on hover
                y: randoms.y * 0.5,
                rotate: randoms.rotate * 0.2,
                scale: 1.1,
                transition: { type: "spring", damping: 15, stiffness: 200 },
              },
            }}
          >
            {letter === " " ? "\xA0" : letter}
          </motion.span>
        );
      })}
    </motion.div>
  );
};

export default MagneticScatterText;
`;export{e as default};