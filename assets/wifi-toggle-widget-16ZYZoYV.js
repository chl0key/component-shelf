var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/widgets/wifi-toggle-widget.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils.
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

import { forwardRef, useState, type ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";
import { Wifi } from "lucide-react";

// iOS-style Wi-Fi card with a status dot, network label, and on/off switch.
export type WiFiToggleWidgetProps = Readonly<
  {
    // Network name shown when Wi-Fi is on.
    networkName?: string;
    // Initial toggle state when the widget first renders.
    defaultOn?: boolean;
  } & ComponentPropsWithoutRef<"div">
>;

// iOS-style Wi-Fi card with a status dot, network label, and on/off switch.
export const WiFiToggleWidget = forwardRef<
  HTMLDivElement,
  WiFiToggleWidgetProps
>(
  (
    { className, networkName = "Studio-5G", defaultOn = false, ...props },
    ref,
  ) => {
    const [on, setOn] = useState(defaultOn);

    return (
      <div
        ref={ref}
        data-slot="wifi-toggle-widget"
        className={cn(
          "flex h-44 w-44 flex-col overflow-hidden rounded-3xl border border-border bg-background p-4 font-sans shadow-lg shadow-black/5 select-none",
          className,
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
            Wi-Fi
          </p>
          {/* Green dot = connected, gray dot = off. */}
          <span
            aria-hidden
            className={cn(
              "h-2 w-2 shrink-0 rounded-full transition-colors",
              on ? "bg-emerald-500" : "bg-neutral-300",
            )}
          />
          <span className="sr-only">{on ? "Connected" : "Off"}</span>
        </div>

        {/* Icon and network details update based on the toggle state. */}
        <div className="flex flex-1 flex-col items-center justify-center gap-1 py-2">
          <div
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full transition-colors",
              on ? "bg-muted" : "bg-muted",
            )}
          >
            <Wifi
              size={22}
              className={cn(
                "transition-colors",
                on ? "text-foreground" : "text-neutral-300",
              )}
            />
          </div>
          <p
            className={cn(
              "max-w-full truncate text-xs font-semibold",
              on ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {on ? networkName : "No network"}
          </p>
          <p className="text-[10px] text-muted-foreground">
            {on ? "WPA3 · 5 GHz" : "Tap to connect"}
          </p>
        </div>

        {/* Bottom switch — slides right when Wi-Fi is on. */}
        <div className="flex justify-center">
          <button
            type="button"
            aria-label="Toggle Wi-Fi"
            aria-pressed={on}
            onClick={() => setOn(!on)}
            className={cn(
              "flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors",
              on ? "bg-emerald-400" : "bg-neutral-200",
            )}
          >
            <span
              className={cn(
                "h-5 w-5 rounded-full bg-background shadow-sm transition-transform duration-200 ease-out",
                on ? "translate-x-5" : "translate-x-0",
              )}
            />
          </button>
        </div>
      </div>
    );
  },
);

WiFiToggleWidget.displayName = "WiFiToggleWidget";
`;export{e as default};