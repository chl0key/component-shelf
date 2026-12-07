var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/audio/now-playing-bar.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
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

import { forwardRef, type ComponentPropsWithoutRef, useState } from "react";


import { cn } from "@/lib/utils";

import { Play, Pause, SkipForward, SkipBack } from "lucide-react";

export type NowPlayingBarProps = Readonly<
  {
    title?: string;
    artist?: string;
    progress?: number;
    artwork?: string;
    defaultPlaying?: boolean;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Now Playing component — styled with Tailwind CSS.
export const NowPlayingBar = forwardRef<HTMLDivElement, NowPlayingBarProps>(
  (
    {
      className,
      title = "Midnight Dreams",
      artist = "The Weekend",
      progress = 60,
      artwork = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/background1.webp",
      defaultPlaying = true,
      ...props
    },
    ref,
  ) => {
    const [playing, setPlaying] = useState(defaultPlaying);

    return (
      <div
        ref={ref}
        data-slot="now-playing-bar"
        className={cn(
          "flex w-80 items-center gap-3 rounded-2xl border border-neutral-800 bg-neutral-950 px-3 py-3 font-sans shadow-lg",
          className,
        )}
        {...props}
      >
        <div
          data-slot="now-playing-bar-artwork"
          className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg"
        >
          <img
            src={artwork}
            alt={title}
            className="object-cover"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          />
        </div>

        <div data-slot="now-playing-bar-info" className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium text-white">{title}</p>

          <p className="truncate text-[10px] text-neutral-500">{artist}</p>
        </div>

        <div
          data-slot="now-playing-bar-controls"
          className="flex items-center gap-2"
        >
          <button
            type="button"
            aria-label="Previous track"
            className="cursor-pointer text-sm text-neutral-500 transition-colors hover:text-white"
          >
            <SkipBack size={14} />
          </button>

          <button
            type="button"
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => setPlaying(!playing)}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-xs text-neutral-900 transition-transform hover:scale-105"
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
            className="cursor-pointer text-sm text-neutral-500 transition-colors hover:text-white"
          >
            <SkipForward size={14} />
          </button>
        </div>

        <div
          data-slot="now-playing-bar-progress"
          className="hidden h-1 w-16 overflow-hidden rounded-full bg-neutral-800 md:block"
        >
          <div
            className="h-full rounded-full bg-emerald-500"
            style={{
              width: \`\${Math.min(Math.max(progress, 0), 100)}%\`,
            }}
          />
        </div>
      </div>
    );
  },
);

NowPlayingBar.displayName = "NowPlayingBar";
`;export{e as default};