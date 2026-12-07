var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/notifications/chat-bubble-notification-banner.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils, next/image swapped for img, sample photos load from the MIT repo on raw.githubusercontent.com.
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

import {
  forwardRef,
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
} from "react";


import { cn } from "@/lib/utils";
import { X } from "lucide-react";

const EXIT_MS = 260;

export type ChatBubbleNotificationBannerProps = Readonly<
  {
    sender?: string;
    message?: string;
    time?: string;
    avatarSrc?: string;
    avatarAlt?: string;
    showTriggerLabel?: string;
    onDismiss?: () => void;
    onShow?: () => void;
  } & ComponentPropsWithoutRef<"output">
>;

// Chat bubble alert — sender label above a rounded message bubble.
export const ChatBubbleNotificationBanner = forwardRef<
  HTMLOutputElement,
  ChatBubbleNotificationBannerProps
>(
  (
    {
      className,
      sender = "Maya",
      message = "Running 5 min late — start without me if you need to",
      time = "just now",
      avatarSrc = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/woman.png",
      avatarAlt = "Maya",
      showTriggerLabel = "Show chat alert",
      onDismiss,
      onShow,
      ...props
    },
    ref,
  ) => {
    const [phase, setPhase] = useState<"open" | "closing" | "closed">("open");

    useEffect(() => {
      if (phase !== "closing") return;
      const timer = globalThis.setTimeout(() => setPhase("closed"), EXIT_MS);
      return () => globalThis.clearTimeout(timer);
    }, [phase]);

    const handleDismiss = () => {
      if (phase !== "open") return;
      setPhase("closing");
      onDismiss?.();
    };

    const handleShow = () => {
      setPhase("open");
      onShow?.();
    };

    if (phase === "closed") {
      return (
        <button
          type="button"
          onClick={handleShow}
          className={cn(
            "cursor-pointer rounded-full bg-neutral-100 px-4 py-2 text-xs font-medium text-neutral-700",
            "opacity-100 transition-opacity duration-200 hover:bg-neutral-200 starting:opacity-0",
            className,
          )}
        >
          {showTriggerLabel}
        </button>
      );
    }

    return (
      <output
        ref={ref}
        data-slot="chat-bubble-notification-banner"
        data-phase={phase}
        className={cn(
          "relative block w-72 font-sans",
          "translate-y-0 opacity-100 starting:translate-y-2 starting:opacity-0",
          "transition-all duration-300 ease-out",
          "data-[phase=closing]:translate-y-1.5 data-[phase=closing]:opacity-0",
          className,
        )}
        {...props}
      >
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss"
          className="absolute -top-1 -right-1 z-10 flex size-6 cursor-pointer items-center justify-center rounded-full bg-white text-neutral-400 shadow-sm transition-colors hover:text-neutral-600"
        >
          <X size={10} strokeWidth={2} />
        </button>

        <div className="flex items-end gap-2">
          <div className="relative size-7 shrink-0 overflow-hidden rounded-full bg-neutral-200">
            <img
              src={avatarSrc}
              alt={avatarAlt}
              className="object-cover"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="mb-1 px-1 text-[11px] font-medium text-neutral-600">
              {sender}
            </p>
            <p className="rounded-2xl rounded-bl-md bg-neutral-100 px-3.5 py-2.5 text-[12px] leading-relaxed text-neutral-800">
              {message}
            </p>
            <p className="mt-1 px-1 text-right text-[10px] text-neutral-400">
              {time}
            </p>
          </div>
        </div>
      </output>
    );
  },
);

ChatBubbleNotificationBanner.displayName = "ChatBubbleNotificationBanner";
`;export{e as default};