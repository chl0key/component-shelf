var e=`"use client";

// From Kokonut UI (https://github.com/kokonut-labs/kokonutui/blob/main/components/kokonutui/attract-button.tsx), MIT. Copyright (c) 2025 kokonutUI.
// Adapted for Chloe's component shelf: imports point at files in this folder.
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

/**
 * @author: @dorianbaffier
 * @description: Attract Button
 * @version: 1.0.0
 * @date: 2025-06-26
 * @license: MIT
 * @website: https://kokonutui.com
 * @github: https://github.com/kokonut-labs/kokonutui
 */

import { Magnet } from "lucide-react";
import { motion, type Transition, useReducedMotion } from "motion/react";
import {
  type ComponentProps,
  type FocusEvent,
  type PointerEvent,
  useEffect,
  useState,
} from "react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

interface AttractButtonProps extends ComponentProps<"button"> {
  particleCount?: number;
  /** Max distance in px that particles scatter from the button's center. */
  attractRadius?: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
}

const SPRING: Transition = { type: "spring", duration: 0.5, bounce: 0.2 };

export default function AttractButton({
  className,
  children,
  particleCount = 12,
  attractRadius = 180,
  onPointerEnter,
  onPointerLeave,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  onFocus,
  onBlur,
  ...props
}: AttractButtonProps) {
  const [isPointerAttracting, setIsPointerAttracting] = useState(false);
  const [isFocusVisible, setIsFocusVisible] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setParticles(
      Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: (Math.random() * 2 - 1) * attractRadius,
        y: (Math.random() * 2 - 1) * attractRadius,
      }))
    );
  }, [particleCount, attractRadius]);

  // Mouse attracts on hover. Touch and pen attract only while pressed, so a
  // tap can't leave the button stuck in the attracting state.
  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerEnter?.(event);
    if (event.pointerType === "mouse") {
      setIsPointerAttracting(true);
    }
  };

  const handlePointerLeave = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(event);
    if (event.pointerType === "mouse") {
      setIsPointerAttracting(false);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerDown?.(event);
    if (event.pointerType !== "mouse") {
      setIsPointerAttracting(true);
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerUp?.(event);
    if (event.pointerType !== "mouse") {
      setIsPointerAttracting(false);
    }
  };

  const handlePointerCancel = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerCancel?.(event);
    if (event.pointerType !== "mouse") {
      setIsPointerAttracting(false);
    }
  };

  // Keyboard focus attracts too. Mouse clicks also focus the button, so only
  // :focus-visible counts, which keeps a click from holding the effect on.
  const handleFocus = (event: FocusEvent<HTMLButtonElement>) => {
    onFocus?.(event);
    setIsFocusVisible(event.currentTarget.matches(":focus-visible"));
  };

  const handleBlur = (event: FocusEvent<HTMLButtonElement>) => {
    onBlur?.(event);
    setIsFocusVisible(false);
  };

  const isAttracting = isPointerAttracting || isFocusVisible;
  const pullIn = isAttracting && !shouldReduceMotion;

  return (
    <Button
      {...props}
      className={cn(
        "relative min-w-40",
        "bg-violet-100 dark:bg-violet-900",
        "hover:bg-violet-200 dark:hover:bg-violet-800",
        "text-violet-600 dark:text-violet-300",
        "border border-violet-300 dark:border-violet-700",
        "transition-[color,background-color,border-color,scale] duration-150 ease-out active:scale-[0.97]",
        className
      )}
      onBlur={handleBlur}
      onFocus={handleFocus}
      onPointerCancel={handlePointerCancel}
      onPointerDown={handlePointerDown}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerUp={handlePointerUp}
    >
      {particles.map((particle) => (
        <motion.div
          animate={pullIn ? { x: 0, y: 0 } : { x: particle.x, y: particle.y }}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute h-1.5 w-1.5 rounded-full",
            "bg-violet-400 dark:bg-violet-300",
            "transition-opacity duration-300",
            isAttracting ? "opacity-100" : "opacity-40"
          )}
          initial={{ x: particle.x, y: particle.y }}
          key={particle.id}
          transition={SPRING}
        />
      ))}
      <span className="relative flex w-full items-center justify-center gap-2">
        <Magnet
          className={cn(
            "h-4 w-4 transition-transform duration-300",
            isAttracting && "motion-safe:scale-110"
          )}
        />
        {children ?? (isAttracting ? "Attracting" : "Hover me")}
      </span>
    </Button>
  );
}
`;export{e as default};