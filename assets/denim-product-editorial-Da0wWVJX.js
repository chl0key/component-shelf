var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/text/denim-product-editorial-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils, next/image swapped for img, LoopArrow annotation copied alongside, sample photos load from the MIT repo on raw.githubusercontent.com.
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
import { LoopArrow } from "./loop-arrow";

export type DenimProductEditorialCardProps = Readonly<
  {
    detailImage?: string;
    outfitImage?: string;
    description?: string;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Denim Product Editorial component — styled with Tailwind CSS.
export const DenimProductEditorialCard = forwardRef<
  HTMLDivElement,
  DenimProductEditorialCardProps
>(
  (
    {
      className,
      detailImage = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/wallpaper-2.png",
      outfitImage = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background1.webp",
      description = "THE NEW DENIM CASUAL DRESS HAS BEEN THOUGHTFULLY DESIGNED FOR YOUR COMFORT AND CONSCIENCE. MADE FROM ALL RECYCLED FABRICS WITH AN ADJUSTABLE FIT, THIS IS THE STAPLE FOR YOUR WARDROBE.",
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="denim-product-editorial-card"
      className={cn(
        "w-[24rem] overflow-visible bg-[#f2f2f2] px-12 py-9 font-sans",
        className,
      )}
      {...props}
    >
      <div className="relative">
        <div className="grid grid-cols-2 gap-x-10">
          <div className="relative">
            <p className="mb-3 font-serif text-[11px] leading-snug text-neutral-900 italic">
              RECYCLED FABRICS
            </p>

            <div className="relative aspect-square w-full overflow-hidden bg-neutral-200">
              <img
                src={detailImage}
                alt="Denim strap detail"
                className="object-cover"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
              />
            </div>

            <div className="pointer-events-none absolute top-26 -left-21 flex w-30 -rotate-90 items-center gap-1.5">
              <p className="shrink-0 font-serif text-[11px] leading-none text-neutral-900 italic">
                REINFORCED SEAMS
              </p>
              <div className="flex shrink-0 items-center">
                <div className="h-0 w-9 border-t border-dotted border-neutral-900" />
                <div
                  className="size-3.5 shrink-0 rounded-full border border-dotted border-neutral-900"
                  aria-hidden
                />
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square w-full overflow-hidden bg-neutral-200">
              <img
                src={outfitImage}
                alt="Denim outfit full look"
                className="object-cover"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
              />
            </div>

            <p className="mt-3 font-serif text-[11px] leading-none text-neutral-900 italic">
              ADJUSTABLE WAIST
            </p>
          </div>
        </div>

        <LoopArrow
          color="#171717"
          aria-hidden
          className="pointer-events-none absolute top-[6.15rem] left-[7.35rem] z-10 h-[3.35rem] w-25"
        />
      </div>

      <p className="mt-8 font-mono text-[9px] leading-[1.65] tracking-[0.04em] text-neutral-900 uppercase">
        {description}
      </p>
    </div>
  ),
);

DenimProductEditorialCard.displayName = "DenimProductEditorialCard";
`;export{e as default};