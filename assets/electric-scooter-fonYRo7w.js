var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/widgets/electric-scooter-widget.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

import { forwardRef, type ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";
import { Leaf, Bike } from "lucide-react";

export type ElectricScooterWidgetProps = Readonly<
  {
    title?: string;
    date?: string;
    distance?: string;
    avgSpeed?: string;
    duration?: string;
    image?: string;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Electric Scooter component — styled with Tailwind CSS.
export const ElectricScooterWidget = forwardRef<
  HTMLDivElement,
  ElectricScooterWidgetProps
>(
  (
    {
      className,
      title = "Electric Scooter",
      date = "12 Aug 2024",
      distance = "3.2km",
      avgSpeed = "18.4km/h",
      duration = "22 min",
      image = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/scooter.png",
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="electric-scooter-widget"
      className={cn(
        "flex w-72 items-stretch gap-3 rounded-3xl border border-neutral-100 bg-white p-3 font-sans shadow-lg",
        className,
      )}
      {...props}
    >
      <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-neutral-50">
        <img
          src={image}
          alt={title}
          className="object-contain p-2"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-bold text-neutral-900">{title}</p>
            <p className="text-[10px] text-neutral-500">{date}</p>
          </div>
          <Leaf size={14} className="text-emerald-500" aria-hidden />
        </div>

        <div className="grid grid-cols-3 gap-1 border-t border-neutral-100 pt-2">
          <div>
            <p className="text-[9px] text-neutral-400">Distance</p>
            <p className="text-[10px] font-semibold">{distance}</p>
          </div>
          <div>
            <p className="text-[9px] text-neutral-400">Avg speed</p>
            <p className="text-[10px] font-semibold">{avgSpeed}</p>
          </div>
          <div>
            <p className="text-[9px] text-neutral-400">Duration</p>
            <p className="flex items-center gap-0.5 text-[10px] font-semibold">
              <Bike size={8} />
              {duration}
            </p>
          </div>
        </div>
      </div>
    </div>
  ),
);

ElectricScooterWidget.displayName = "ElectricScooterWidget";
`;export{e as default};