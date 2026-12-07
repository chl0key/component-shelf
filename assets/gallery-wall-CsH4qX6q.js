var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/gallery/gallery-wall-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

export type GalleryWallCardProps = Readonly<
  {
    imageSrc?: string;
    imageAlt?: string;
    artist?: string;
    title?: string;
    year?: string;
    gallery?: string;
  } & ComponentPropsWithoutRef<"div">
>;

export const GalleryWallCard = forwardRef<HTMLDivElement, GalleryWallCardProps>(
  (
    {
      className,
      imageSrc = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background5.webp",
      imageAlt = "Artwork preview",
      artist = "Elena Marchetti",
      title = "Winter Light Study",
      year = "2019",
      gallery = "Studio 14 Gallery",
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        data-slot="gallery-wall-card"
        className={cn("w-72 font-sans", className)}
        {...props}
      >
        <div className="rounded-sm border border-neutral-200 bg-white p-3 shadow-[0_16px_34px_rgba(15,23,42,0.12)]">
          <div className="border border-neutral-100 bg-[#f7f4ef] p-3">
            <div className="relative aspect-4/5 overflow-hidden bg-neutral-200">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="object-cover"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
              />
            </div>
          </div>

          <div className="mt-4 px-1">
            <p className="text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
              {gallery}
            </p>
            <p className="mt-1 font-serif text-sm text-neutral-800 italic">
              {title}
            </p>
            <div className="mt-2 flex items-center justify-between gap-2 text-xs text-neutral-500">
              <span>{artist}</span>
              <span>{year}</span>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

GalleryWallCard.displayName = "GalleryWallCard";
`;export{e as default};