var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/gallery/photo-contact-sheet-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

export type ContactSheetFrame = {
  src: string;
  number: string;
};

export type PhotoContactSheetCardProps = Readonly<
  {
    rollLabel?: string;
    frames?: ContactSheetFrame[];
  } & ComponentPropsWithoutRef<"div">
>;

const defaultFrames: ContactSheetFrame[] = [
  { src: "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background5.webp", number: "01" },
  { src: "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background1.webp", number: "03" },
  { src: "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/wallpaper-11.png", number: "04" },
  { src: "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/wallpaper-2.png", number: "02" },
];

// Production-ready Photo Contact Sheet component — styled with Tailwind CSS.
export const PhotoContactSheetCard = forwardRef<
  HTMLDivElement,
  PhotoContactSheetCardProps
>(
  (
    {
      className,
      rollLabel = "Contact sheet — Roll 12A",
      frames = defaultFrames,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="photo-contact-sheet-card"
      className={cn("w-xs bg-neutral-100 p-3 font-mono", className)}
      {...props}
    >
      <p className="mb-2 text-[9px] tracking-wider text-neutral-500 uppercase">
        {rollLabel}
      </p>
      <div className="grid grid-cols-2 gap-2">
        {frames.map((frame) => (
          <div
            key={frame.number}
            className="group relative aspect-4/5 overflow-hidden border border-neutral-300 bg-white"
          >
            <img
              src={frame.src}
              alt={\`Frame \${frame.number}\`}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
            <span className="absolute top-1 left-1 bg-white/90 px-1 py-px text-[8px] font-bold text-neutral-800">
              {frame.number}
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
);

PhotoContactSheetCard.displayName = "PhotoContactSheetCard";
`;export{e as default};