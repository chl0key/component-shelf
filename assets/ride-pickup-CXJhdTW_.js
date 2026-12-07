var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/widgets/ride-pickup-widget.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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
import { Car } from "lucide-react";

// Ride-hailing pickup card — ETA, vehicle info, and driver photo.
export type RidePickupWidgetProps = Readonly<
  {
    eta?: string;
    message?: string;
    vehicle?: string;
    image?: string;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Ride Pickup component — styled with Tailwind CSS.
export const RidePickupWidget = forwardRef<
  HTMLDivElement,
  RidePickupWidgetProps
>(
  (
    {
      className,
      eta = "2 min",
      message = "Meet at the pickup point",
      vehicle = "Mercedes-Benz S00121",
      image = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/car.png",
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="ride-pickup-widget"
      className={cn(
        "flex h-44 w-44 flex-col rounded-3xl border border-neutral-100 bg-white font-sans shadow-lg",
        className,
      )}
      {...props}
    >
      <div className="flex items-center justify-between px-4 pt-4">
        <span className="text-xs font-bold tracking-wide text-neutral-900">
          Uber
        </span>
        <span className="text-[10px] font-bold text-green-500">{eta}</span>
      </div>

      <div className="relative mx-auto my-2 h-20 w-32">
        <img
          src={image}
          alt={vehicle}
          className="object-contain"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        />
      </div>

      <div className="mt-auto rounded-b-3xl bg-neutral-50 px-4 py-3">
        <p className="text-[11px] font-semibold text-neutral-900">{message}</p>
        <p className="flex items-center gap-1 text-[10px] text-neutral-500">
          <Car size={10} />
          {vehicle}
        </p>
      </div>
    </div>
  ),
);

RidePickupWidget.displayName = "RidePickupWidget";
`;export{e as default};