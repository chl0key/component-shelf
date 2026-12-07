var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/travel/travel-postcard-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

import { MapPin } from "lucide-react";

export type TravelPostcardCardProps = Readonly<
  {
    image?: string;
    title?: string;
    message?: string;
    location?: string;
    country?: string;
    date?: string;
    author?: string;
    icon?: React.ReactNode;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Travel Postcard component — styled with Tailwind CSS.
export const TravelPostcardCard = forwardRef<
  HTMLDivElement,
  TravelPostcardCardProps
>(
  (
    {
      className,
      image = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background1.webp",
      title = "Greetings from Sundarbans!",
      message = "Postcard",
      location = "West Bengal, India",
      country = "INDIA",
      date = "06.2026",
      author = "JD",
      icon,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        data-slot="travel-postcard-card"
        className={cn(
          "w-72 overflow-hidden border border-[#e8e0d0] bg-[#fffdf5] font-serif shadow-[4px_4px_0_#e8e0d0]",
          className,
        )}
        {...props}
      >
        {/* Image section */}
        <div className="relative h-40">
          <img
            src={image}
            alt={title}
            className="object-cover sepia-[0.2]"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          />

          {/* Map badge */}
          <div className="absolute top-2 right-2 flex h-10 w-8 flex-col items-center justify-center border border-neutral-100 bg-white/90 shadow-sm">
            {icon ?? <MapPin size={10} className="text-[#55534f]" />}
            <span className="mt-0.5 font-mono text-[6px] text-neutral-500">
              {country}
            </span>
          </div>
        </div>

        <div className="relative p-4">
          {/* decorative stamp */}
          <div className="absolute top-3 right-4 h-20 w-16 rotate-3 rounded-sm border-2 border-red-400/40 opacity-30" />

          <p className="mb-2 font-mono text-[10px] tracking-[0.3em] text-[#a09080] uppercase">
            {message}
          </p>

          <h3 className="mb-2 text-lg leading-snug font-normal text-[#3d3530] italic">
            {title}
          </h3>

          <div className="flex items-center gap-1.5 text-[11px] text-[#8a7e70]">
            <MapPin size={10} />
            <span>{location}</span>
          </div>

          <p className="mt-3 text-right font-mono text-[10px] text-[#b0a595]">
            — {author} · {date}
          </p>
        </div>
      </div>
    );
  },
);

TravelPostcardCard.displayName = "TravelPostcardCard";
`;export{e as default};