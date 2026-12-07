var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/gallery/photo-album-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

import { forwardRef, useState, type ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export type AlbumPhoto = {
  id: string;
  place: string;
  date: string;
  src: string;
};

export type PhotoAlbumCardProps = Readonly<
  {
    photos?: AlbumPhoto[];
    onSlideChange?: (index: number, photo: AlbumPhoto) => void;
  } & ComponentPropsWithoutRef<"div">
>;

const defaultPhotos: AlbumPhoto[] = [
  { id: "1", place: "Kyoto", date: "Mar 12", src: "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background5.webp" },
  { id: "2", place: "Osaka", date: "Apr 03", src: "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background1.webp" },
  { id: "3", place: "Hokkaido", date: "Jan 28", src: "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/wallpaper-2.png" },
  { id: "4", place: "Tokyo", date: "Jun 14", src: "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/wallpaper-11.png" },
];

// Production-ready Photo Album component — styled with Tailwind CSS.
export const PhotoAlbumCard = forwardRef<HTMLDivElement, PhotoAlbumCardProps>(
  ({ className, photos = defaultPhotos, onSlideChange, ...props }, ref) => {
    const [index, setIndex] = useState(0);
    const total = photos.length;

    const select = (next: number) => {
      setIndex(next);
      onSlideChange?.(next, photos[next]);
    };

    const prev = () => select((index - 1 + total) % total);
    const next = () => select((index + 1) % total);

    const current = photos[index];

    return (
      <div
        ref={ref}
        data-slot="photo-album-card"
        className={cn(
          "w-80 overflow-hidden rounded-2xl border border-neutral-100 bg-white font-sans shadow-lg",
          className,
        )}
        {...props}
      >
        <div className="relative aspect-square bg-neutral-100">
          {photos.map((photo, i) => (
            <img
              key={photo.id}
              src={photo.src}
              alt={photo.place}
              fetchPriority={i === 0 ? "high" : "auto"}
              className={cn(
                "object-cover transition-opacity duration-300 ease-out",
                i === index ? "opacity-100" : "opacity-0",
              )}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
          ))}

          <button
            type="button"
            aria-label="Previous photo"
            onClick={prev}
            className="absolute inset-y-0 left-0 z-10 w-1/3 cursor-pointer"
          />
          <button
            type="button"
            aria-label="Next photo"
            onClick={next}
            className="absolute inset-y-0 right-0 z-10 w-1/3 cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-neutral-100 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-neutral-900">
              {current.place}
            </p>
            <p className="text-xs text-neutral-400">{current.date}</p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {photos.map((photo, i) => (
              <button
                key={photo.id}
                type="button"
                aria-label={\`Show \${photo.place}\`}
                aria-pressed={i === index}
                onClick={() => select(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-200",
                  i === index ? "w-5 bg-neutral-900" : "w-1.5 bg-neutral-300",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    );
  },
);

PhotoAlbumCard.displayName = "PhotoAlbumCard";
`;export{e as default};