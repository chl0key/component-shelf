var e=`// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/gallery/film-strip-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

export type FilmStripCardProps = Readonly<
  {
    frames?: string[];
    label?: string;
  } & ComponentPropsWithoutRef<"div">
>;

const defaultFrames = [
  "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/wallpaper-2.png",
  "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background1.webp",
  "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/wallpaper-11.png",
  "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background5.webp",
];

const LEFT_SPROCKET_HOLES = [
  "left-sprocket-1",
  "left-sprocket-2",
  "left-sprocket-3",
  "left-sprocket-4",
  "left-sprocket-5",
  "left-sprocket-6",
  "left-sprocket-7",
  "left-sprocket-8",
] as const;

const RIGHT_SPROCKET_HOLES = [
  "right-sprocket-1",
  "right-sprocket-2",
  "right-sprocket-3",
  "right-sprocket-4",
  "right-sprocket-5",
  "right-sprocket-6",
  "right-sprocket-7",
  "right-sprocket-8",
] as const;

// Production-ready Film Strip component — styled with Tailwind CSS.
export const FilmStripCard = forwardRef<HTMLDivElement, FilmStripCardProps>(
  (
    {
      className,
      frames = defaultFrames,
      label = "Roll 24 · Kodak Portra",
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="film-strip-card"
      className={cn("w-sm font-mono", className)}
      {...props}
    >
      <p className="mb-2 text-center text-[9px] tracking-widest text-neutral-400 uppercase">
        {label}
      </p>
      <div className="relative rounded-sm bg-neutral-900 px-2 py-3 shadow-lg">
        <div className="absolute top-0 bottom-0 left-0 flex w-3 flex-col justify-evenly">
          {LEFT_SPROCKET_HOLES.map((holeId) => (
            <div
              key={holeId}
              className="mx-auto h-2 w-1.5 rounded-sm bg-neutral-700"
            />
          ))}
        </div>
        <div className="absolute top-0 right-0 bottom-0 flex w-3 flex-col justify-evenly">
          {RIGHT_SPROCKET_HOLES.map((holeId) => (
            <div
              key={holeId}
              className="mx-auto h-2 w-1.5 rounded-sm bg-neutral-700"
            />
          ))}
        </div>
        <div className="mx-4 flex gap-1 overflow-hidden">
          {frames.map((src, frameNumber) => (
            <div
              key={src}
              className="relative h-20 w-16 shrink-0 overflow-hidden border-2 border-neutral-800 md:h-24 md:w-20"
            >
              <img
                src={src}
                alt={\`Frame \${frameNumber + 1}\`}
                className="object-cover"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
              />
              <span className="absolute bottom-0.5 left-0.5 bg-black/60 px-1 text-[7px] text-white">
                {String(frameNumber + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
);

FilmStripCard.displayName = "FilmStripCard";
`;export{e as default};