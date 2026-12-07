var e=`"use client";

// From coss ui (https://github.com/cosscom/ui/tree/main/apps/ui/registry/default/chat), MIT. Copyright (c) 2025 coss.com and Origin UI.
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
import { motion, useReducedMotion } from "motion/react";
import type { ReactElement } from "react";
import { cn } from "@/lib/utils";
import { ChatBubble, type ChatBubbleProps } from "./chat-bubble";

export type ChatMessageBubbleProps = Omit<
  ChatBubbleProps,
  "align" | "variant" | "grouped" | "render"
> & {
  side: "incoming" | "outgoing";
  firstInGroup?: boolean;
  animateEntrance?: boolean;
  highlighted?: boolean;
  onAnimationComplete?: () => void;
};

export function ChatMessageBubble({
  side,
  firstInGroup = true,
  animateEntrance = false,
  highlighted = false,
  children,
  className,
  onAnimationComplete,
  ...props
}: ChatMessageBubbleProps): ReactElement {
  const reduceMotion = useReducedMotion();
  const entranceOrigin =
    side === "outgoing"
      ? "origin-top-right rtl:origin-top-left"
      : "origin-top-left rtl:origin-top-right";
  return (
    <ChatBubble
      {...props}
      align={side === "outgoing" ? "end" : "start"}
      variant={side === "outgoing" ? "default" : "muted"}
      grouped={!firstInGroup}
      data-slot="chat-message-bubble"
      className={cn(highlighted ? "origin-center" : entranceOrigin, className)}
      render={
        <motion.div
          initial={
            animateEntrance && !reduceMotion
              ? { transform: "scale(0.92)" }
              : false
          }
          animate={highlighted && !reduceMotion ? "attention" : "rest"}
          variants={{
            rest: {
              transform: "scale(1)",
              transition: reduceMotion
                ? { duration: 0 }
                : { type: "spring", duration: 0.35, bounce: 0.45 },
            },
            attention: {
              transform: ["scale(1)", "scale(1.05)", "scale(1)"],
              transition: {
                duration: 0.42,
                times: [0, 0.28, 1],
                ease: [
                  [0.16, 1, 0.3, 1],
                  [0.34, 1.56, 0.64, 1],
                ],
              },
            },
          }}
          onAnimationComplete={onAnimationComplete}
        />
      }
    >
      {children}
      {highlighted && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-2 ring-foreground/25 ring-offset-2 ring-offset-background"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.42, times: [0, 0.28, 1], ease: "easeOut" }}
        />
      )}
    </ChatBubble>
  );
}
`;export{e as default};