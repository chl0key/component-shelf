var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/notifications/incoming-call-notification-banner.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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
import { Phone, PhoneOff } from "lucide-react";

const EXIT_MS = 260;

export type IncomingCallNotificationBannerProps = Readonly<
  {
    caller?: string;
    callType?: string;
    avatarSrc?: string;
    avatarAlt?: string;
    showTriggerLabel?: string;
    onDismiss?: () => void;
    onAccept?: () => void;
    onShow?: () => void;
  } & ComponentPropsWithoutRef<"output">
>;

// Incoming call — avatar, caller name, accept/decline actions.
export const IncomingCallNotificationBanner = forwardRef<
  HTMLOutputElement,
  IncomingCallNotificationBannerProps
>(
  (
    {
      className,
      caller = "Sarah Chen",
      callType = "FaceTime Audio",
      avatarSrc = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/woman.png",
      avatarAlt = "Caller",
      showTriggerLabel = "Show incoming call",
      onDismiss,
      onAccept,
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
            "cursor-pointer rounded-xl bg-[#f2f2f7] px-4 py-2 text-xs font-medium text-neutral-700",
            "opacity-100 starting:opacity-0",
            "transition-opacity duration-280 ease-out hover:bg-[#e8e8ed]",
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
        data-slot="incoming-call-notification-banner"
        data-phase={phase}
        className={cn(
          "block w-80 rounded-[1.25rem] border border-white/70 bg-white/90 p-3.5 font-sans backdrop-blur-xl",
          "shadow-[0_8px_32px_-4px_rgba(0,0,0,0.10)]",
          "translate-y-0 opacity-100 starting:-translate-y-2.5 starting:opacity-0",
          "transition-all duration-340 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]",
          "data-[phase=closing]:-translate-y-2 data-[phase=closing]:opacity-0",
          "data-[phase=closing]:duration-260 data-[phase=closing]:ease-[cubic-bezier(0.4,0,0.6,1)]",
          className,
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <div className="relative size-11 shrink-0 overflow-hidden rounded-full ring-2 ring-neutral-100">
            <img
              src={avatarSrc}
              alt={avatarAlt}
              className="object-cover"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold text-neutral-900">
              {caller}
            </p>
            <p className="truncate text-[12px] text-neutral-500">{callType}</p>
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={handleDismiss}
            className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-red-500 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-red-600"
          >
            <PhoneOff size={14} strokeWidth={2} aria-hidden />
            Decline
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-emerald-500 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-emerald-600"
          >
            <Phone size={14} strokeWidth={2} aria-hidden />
            Accept
          </button>
        </div>
      </output>
    );
  },
);

IncomingCallNotificationBanner.displayName = "IncomingCallNotificationBanner";
`;export{e as default};