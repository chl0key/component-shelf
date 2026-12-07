var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/gallery/stamp-postcard-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

export type StampPostcardCardProps = Readonly<
  {
    message?: string;
    location?: string;
    stampValue?: string;
    imageSrc?: string;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Stamp Postcard component — styled with Tailwind CSS.
export const StampPostcardCard = forwardRef<
  HTMLDivElement,
  StampPostcardCardProps
>(
  (
    {
      className,
      message = "Wish you were here! The Sundarbans at golden hour — absolutely unreal.",
      location = "Sundarbans, WB",
      stampValue = "₹5",
      imageSrc = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background1.webp",
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="stamp-postcard-card"
      className={cn("w-sm font-sans", className)}
      {...props}
    >
      <div className="relative overflow-hidden rounded-sm border border-neutral-200 bg-[#fffef8] shadow-md">
        <div className="relative h-32 md:h-36">
          <img
            src={imageSrc}
            alt={location}
            className="object-cover"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          />
          <div className="absolute top-2 right-2 flex h-14 w-11 rotate-3 flex-col items-center justify-center border-2 border-dashed border-[#b4b1ac] bg-[#f6f2eb]">
            <span className="text-[8px] font-bold text-[#979591]">INDIA</span>
            <span className="text-sm font-black text-[#6b6966]">
              {stampValue}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-0 border-t border-neutral-200">
          <div className="border-r border-neutral-200 p-3">
            <p className="text-[12px] leading-relaxed text-neutral-700 italic">
              {message}
            </p>
          </div>
          <div className="flex flex-col justify-end p-3">
            <p className="font-mono text-[9px] tracking-wider text-neutral-400 uppercase">
              Posted from
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-neutral-800">
              {location}
            </p>
            <div className="mt-3 space-y-2">
              <div className="h-px bg-neutral-200" />
              <div className="h-px bg-neutral-200" />
              <div className="h-px bg-neutral-200" />
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
);

StampPostcardCard.displayName = "StampPostcardCard";
`;export{e as default};