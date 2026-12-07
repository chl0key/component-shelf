var e=`"use client";
// From RareUI (https://github.com/Codewithswappy/rareui/blob/main/components/rareui/LiquidTooltip/LiquidTooltip.tsx), MIT. Copyright (c) 2025 Swapnil Kalambe (RareUI).
// Adapted for Chloe's component shelf: framer-motion to motion/react, neutral popup colours swapped for foreground/background tokens, motion style typed instead of any.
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
import { motion, AnimatePresence, useSpring, useMotionValue, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type Placement = "top" | "bottom" | "left" | "right";

interface LiquidTooltipProps {
  text: string;
  children: React.ReactNode;
  className?: string;
  popupClassName?: string;
  placement?: Placement;
}

export const LiquidTooltip = ({ text, children, className, popupClassName, placement = "top" }: LiquidTooltipProps) => {
  const [isHovered, setIsHovered] = useState(false);

  // Spring physics for the "liquid" feel
  const springConfig = { stiffness: 100, damping: 15, mass: 0.1 };

  // Mouse position tracking for subtle parallax
  const value = useMotionValue(0);

  // Rotate based on movement value
  const rotate = useSpring(useTransform(value, [-100, 100], [-45, 45]), springConfig);

  // Springy movement value
  const springValue = useSpring(value, springConfig);

  const handleMouseMove = (event: React.MouseEvent<HTMLSpanElement>) => {
    if (placement === "top" || placement === "bottom") {
      const halfWidth = event.currentTarget.offsetWidth / 2;
      value.set(event.nativeEvent.offsetX - halfWidth);
    } else {
      const halfHeight = event.currentTarget.offsetHeight / 2;
      value.set(event.nativeEvent.offsetY - halfHeight);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    value.set(0);
  };

  const isVertical = placement === "top" || placement === "bottom";

  const getPositionClasses = () => {
    switch (placement) {
      case "bottom":
        return "left-1/2 -bottom-12 -translate-x-1/2";
      case "left":
        return "top-1/2 -left-2 -translate-y-1/2 -translate-x-full";
      case "right":
        return "top-1/2 -right-2 -translate-y-1/2 translate-x-full";
      case "top":
      default:
        return "left-1/2 -top-12 -translate-x-1/2";
    }
  };

  const getArrowClasses = () => {
    switch (placement) {
      case "bottom":
        return "-top-1 left-1/2 -translate-x-1/2";
      case "left":
        return "-right-1 top-1/2 -translate-y-1/2";
      case "right":
        return "-left-1 top-1/2 -translate-y-1/2";
      case "top":
      default:
        return "-bottom-1 left-1/2 -translate-x-1/2";
    }
  };

  const getAnimation = () => {
    const distance = 10;
    switch (placement) {
      case "bottom":
        return {
          initial: { opacity: 0, scale: 0.6, y: -distance },
          animate: { opacity: 1, scale: 1, y: distance },
          exit: { opacity: 0, scale: 0.6, y: -distance },
        };
      case "left":
        return {
          initial: { opacity: 0, scale: 0.6, x: distance },
          animate: { opacity: 1, scale: 1, x: -distance },
          exit: { opacity: 0, scale: 0.6, x: distance },
        };
      case "right":
        return {
          initial: { opacity: 0, scale: 0.6, x: -distance },
          animate: { opacity: 1, scale: 1, x: distance },
          exit: { opacity: 0, scale: 0.6, x: -distance },
        };
      case "top":
      default:
        return {
          initial: { opacity: 0, scale: 0.6, y: distance },
          animate: { opacity: 1, scale: 1, y: -distance },
          exit: { opacity: 0, scale: 0.6, y: distance },
        };
    }
  };

  const animationProps = getAnimation();

  // Vertical placement: x movement is the parallax. Horizontal placement: y movement.
  const motionStyle = isVertical
    ? { x: springValue, rotate, whiteSpace: "nowrap" as const }
    : { y: springValue, rotate, whiteSpace: "nowrap" as const };

  return (
    <span
      className={cn("relative inline", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={animationProps.initial}
            animate={{ ...animationProps.animate, transition: { type: "spring", stiffness: 260, damping: 20 } }}
            exit={animationProps.exit}
            style={motionStyle}
            className={cn(
              "absolute z-100 flex flex-col items-center justify-center rounded-xl bg-foreground px-3 py-1.5 text-xs font-bold text-background shadow-xl",
              getPositionClasses(),
              popupClassName
            )}
          >
            <span className="relative z-10 font-mono tracking-tight">{text}</span>
            <div className={cn("absolute h-2 w-2 rotate-45 transform bg-foreground", getArrowClasses())} />
          </motion.div>
        )}
      </AnimatePresence>
      <span className="relative z-10">{children}</span>
    </span>
  );
};

export default LiquidTooltip;
`;export{e as default};