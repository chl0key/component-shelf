var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/gallery/gallery-grid-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

import { Sun } from "lucide-react";

export type GalleryGridCardProps = Readonly<
  {
    title?: string;
    subtitle?: string;
    count?: string | number;
    images?: string[];
    overlayText?: string;
    icon?: ReactNode;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Gallery Grid component — styled with Tailwind CSS.
export const GalleryGridCard = forwardRef<HTMLDivElement, GalleryGridCardProps>(
  (
    {
      className,
      title = "Summer Collection",
      subtitle = "Jun 2026",
      count = "24 photos",
      images = ["https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background5.webp", "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background1.webp", "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/wallpaper-11.png"],
      overlayText = "+21",
      icon,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        data-slot="gallery-grid-card"
        className={cn(
          "w-72 overflow-hidden rounded-2xl border border-neutral-100 bg-white font-sans shadow-lg",
          className,
        )}
        {...props}
      >
        <div className="flex items-center justify-between p-3 pb-2">
          <div>
            <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>

            <p className="text-[10px] text-neutral-400">
              {count} · {subtitle}
            </p>
          </div>

          {icon ?? <Sun className="text-neutral-500" size={16} />}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-1 px-3 pb-3">
          {/* Main large image */}
          <div className="relative col-span-2 row-span-2 aspect-square overflow-hidden rounded-xl">
            <img
              src={images[0]}
              alt={title}
              className="object-cover transition-transform duration-500 hover:scale-105"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
          </div>

          {/* Small image 1 */}
          <div className="relative aspect-square overflow-hidden rounded-xl">
            <img
              src={images[1]}
              alt={title}
              className="object-cover"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
          </div>

          {/* Small image 2 with overlay */}
          <div className="relative aspect-square overflow-hidden rounded-xl">
            <img
              src={images[2]}
              alt={title}
              className="object-cover"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />

            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <span className="text-xs font-semibold text-white">
                {overlayText}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

GalleryGridCard.displayName = "GalleryGridCard";
`;export{e as default};