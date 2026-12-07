var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/gallery/polaroid-image-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

export type PolaroidImageCardProps = Readonly<
  {
    image?: string;
    imageAlt?: string;
    caption?: string;
    date?: string;
    rotate?: boolean;
    children?: ReactNode;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Polaroid Image component — styled with Tailwind CSS.
export const PolaroidImageCard = forwardRef<
  HTMLDivElement,
  PolaroidImageCardProps
>(
  (
    {
      className,
      image = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background1.webp",
      imageAlt = "Polaroid photo",
      caption = "Golden hour, Kolkata ☀",
      date = "June, 2026",
      rotate = true,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        data-slot="polaroid-image-card"
        className={cn("group w-56", className)}
        {...props}
      >
        <div
          className={cn(
            "bg-white p-3 pb-10 shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-transform duration-500 ease-out",
            rotate ? "-rotate-2 group-hover:rotate-0" : "",
          )}
        >
          {/* Image */}
          <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
            <img
              src={image}
              alt={imageAlt}
              className="object-cover sepia-[0.15] transition-all duration-500 group-hover:sepia-0"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
          </div>

          {/* Caption */}
          <p className="mt-4 text-center font-serif text-sm text-neutral-600 italic">
            {caption}
          </p>

          {/* Date */}
          <p className="mt-0.5 text-center font-mono text-[10px] text-neutral-400">
            {date}
          </p>

          {/* Optional slot (future extension) */}
          {children}
        </div>
      </div>
    );
  },
);

PolaroidImageCard.displayName = "PolaroidImageCard";
`;export{e as default};