var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/text/daily-motivation-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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
import { Flower } from "lucide-react";

type DailyMotivationCardOwnProps = {
  image?: string;
  imageAlt?: string;
  lineOne?: string;
  lineTwo?: string;
  lineThree?: string;
  lineFour?: string;
  stickerText?: string;
};

export type DailyMotivationCardProps = Readonly<DailyMotivationCardOwnProps> &
  ComponentPropsWithoutRef<"div">;

// Production-ready Daily Motivation component — styled with Tailwind CSS.
export const DailyMotivationCard = forwardRef<
  HTMLDivElement,
  DailyMotivationCardProps
>(
  (
    {
      className,
      image = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background5.webp",
      imageAlt = "Woman holding flowers",
      lineOne = "Your daily",
      lineTwo = "motivation",
      lineThree = "for this Week",
      stickerText = "GOOD DAY!",
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="daily-motivation-card"
      className={cn(
        "relative h-100 w-96 overflow-hidden bg-[#f4f4ea] px-6 pt-6 pb-5 font-sans",
        className,
      )}
      {...props}
    >
      <div className="relative z-10 max-w-44 space-y-1 font-serif text-[1.85rem] leading-[0.92] tracking-tight text-[#2d3e40]">
        <p>{lineOne}</p>
        <p>{lineTwo}</p>
        <p>{lineThree}</p>
      </div>

      <div className="absolute top-6 right-7 z-20 overflow-visible p-1">
        <Flower size={58} color="#2d3e40" />
      </div>

      <div className="absolute right-3 bottom-4 z-10 w-37 rotate-12">
        <div className="bg-white p-2 pb-7 shadow-[0_12px_28px_rgba(45,62,64,0.14)]">
          <div className="relative aspect-4/5 w-full overflow-hidden bg-neutral-100">
            <img
              src={image}
              alt={imageAlt}
              className="object-cover"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
          </div>
        </div>

        <div className="absolute -bottom-1 -left-5 z-20 -rotate-6 rounded-full border-4 border-[#9f93b8] bg-[#e2d9f3] px-3.5 py-1.5">
          <p className="font-sans text-[10px] font-bold tracking-wide text-[#474253]">
            {stickerText}
          </p>
        </div>
      </div>
    </div>
  ),
);

DailyMotivationCard.displayName = "DailyMotivationCard";
`;export{e as default};