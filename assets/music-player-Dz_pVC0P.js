var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/audio/music-player-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

import { Play, Pause, SkipForward, SkipBack } from "lucide-react";

export type MusicPlayerCardProps = Readonly<
  {
    coverImage?: string;
    title?: string;
    artist?: string;
    album?: string;
    currentTime?: string;
    duration?: string;
    progress?: number;
    defaultPlaying?: boolean;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Music Player component — styled with Tailwind CSS.
export const MusicPlayerCard = forwardRef<HTMLDivElement, MusicPlayerCardProps>(
  (
    {
      className,
      coverImage = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background5.webp",
      title = "Midnight Dreams",
      artist = "The Weekend",
      album = "After Hours",
      currentTime = "1:24",
      duration = "3:42",
      progress = 42,
      defaultPlaying = true,
      ...props
    },
    ref,
  ) => {
    const [playing, setPlaying] = useState(defaultPlaying);

    return (
      <div
        ref={ref}
        data-slot="music-player-card"
        className={cn(
          "w-72 overflow-hidden rounded-2xl bg-neutral-950 font-sans shadow-lg",
          className,
        )}
        {...props}
      >
        {/* Cover */}
        <div data-slot="music-player-card-cover" className="relative h-36">
          <img
            src={coverImage}
            alt={title}
            className="object-cover opacity-80"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          />

          <div
            data-slot="music-player-card-overlay"
            className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-950/40 to-transparent"
          />
        </div>

        <div
          data-slot="music-player-card-content"
          className="relative -mt-6 p-4"
        >
          {/* Track Info */}
          <div data-slot="music-player-card-info">
            <h3 className="text-sm font-semibold text-white">{title}</h3>

            <p className="text-[11px] text-neutral-500">
              {artist} · {album}
            </p>
          </div>

          {/* Progress */}
          <div data-slot="music-player-card-progress" className="mt-4">
            <div className="h-1 overflow-hidden rounded-full bg-neutral-800">
              <div
                className="relative h-full rounded-full bg-emerald-500"
                style={{
                  width: \`\${Math.min(Math.max(progress, 0), 100)}%\`,
                }}
              >
                <div className="absolute top-1/2 right-0 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white shadow" />
              </div>
            </div>

            <div className="mt-1 flex justify-between">
              <span className="font-mono text-[9px] text-neutral-600">
                {currentTime}
              </span>

              <span className="font-mono text-[9px] text-neutral-600">
                {duration}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div
            data-slot="music-player-card-controls"
            className="mt-3 flex items-center justify-center gap-5"
          >
            <button
              type="button"
              aria-label="Previous track"
              className="cursor-pointer text-lg text-neutral-500 transition-colors hover:text-white"
            >
              <SkipBack size={14} />
            </button>

            <button
              type="button"
              aria-label={playing ? "Pause" : "Play"}
              onClick={() => setPlaying((prev) => !prev)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white transition-transform hover:scale-105"
            >
              {playing ? (
                <Pause size={14} fill="black" />
              ) : (
                <Play size={14} fill="black" />
              )}
            </button>

            <button
              type="button"
              aria-label="Next track"
              className="cursor-pointer text-lg text-neutral-500 transition-colors hover:text-white"
            >
              <SkipForward size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  },
);

MusicPlayerCard.displayName = "MusicPlayerCard";
`;export{e as default};