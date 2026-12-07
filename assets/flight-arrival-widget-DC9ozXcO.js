var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/widgets/flight-arrival-widget.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

import { forwardRef, type ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";
import { PlaneTakeoff } from "lucide-react";

// Flight arrival countdown card — departure and arrival airports with minutes remaining.
export type FlightArrivalWidgetProps = Readonly<
  {
    // Minutes until arrival — drives the countdown label.
    arrivalMinutes?: number;
    // Departure airport details shown on the left.
    departure?: { time: string; code: string; city: string };
    // Arrival airport details shown on the right.
    arrival?: { time: string; code: string; city: string };
  } & ComponentPropsWithoutRef<"div">
>;

export const FlightArrivalWidget = forwardRef<
  HTMLDivElement,
  FlightArrivalWidgetProps
>(
  (
    {
      className,
      arrivalMinutes = 53,
      departure = { time: "14:30", code: "LHR", city: "London" },
      arrival = { time: "16:30", code: "IST", city: "India" },
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="flight-arrival-widget"
      className={cn(
        "flex h-44 w-44 flex-col justify-between rounded-3xl bg-neutral-900 p-4 font-sans text-white shadow-lg",
        className,
      )}
      {...props}
    >
      <div>
        <p className="text-[11px] text-neutral-400">Arrival in</p>
        <p className="text-2xl font-bold">{arrivalMinutes}min</p>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-[10px]">
          <div>
            <p className="font-semibold">{departure.time}</p>
            <p className="text-neutral-400">
              {departure.code} {departure.city}
            </p>
          </div>
          <div className="text-right">
            <p className="font-semibold">{arrival.time}</p>
            <p className="text-neutral-400">
              {arrival.code} {arrival.city}
            </p>
          </div>
        </div>

        <div className="relative flex items-center">
          <div className="h-1 flex-1 rounded-full bg-orange-500" />
          <div className="absolute left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-neutral-800">
            <PlaneTakeoff size={12} className="text-orange-400" />
          </div>
          <div className="h-1 flex-1 rounded-full border border-dashed border-neutral-600 bg-transparent" />
        </div>
      </div>
    </div>
  ),
);

FlightArrivalWidget.displayName = "FlightArrivalWidget";
`;export{e as default};