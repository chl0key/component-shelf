var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/speed-warp.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: based on the upstream demo; imports point at files on this shelf, default-exported for the gallery.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import React, { useState } from 'react';
import { cn } from "@/lib/utils";
import { SpeedWarp } from "./easy-speed-warp";

export const SpeedWarpShowcase: React.FC = () => {
  const [speed, setSpeed] = useState(28);
  const [starCount, setStarCount] = useState(650);

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-4">
      <div className="relative h-[380px] sm:h-[440px] w-full overflow-hidden rounded-2xl border border-border bg-[#050505] shadow-2xl">
        <SpeedWarp
          speed={speed}
          starCount={starCount}
          className="absolute inset-0 h-full w-full"
        />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4 pointer-events-none">
          <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-lg">
            Engage Warp Drive
          </h3>
          <p className="text-xs sm:text-sm mt-3 font-mono px-3 py-1 rounded-full bg-black/60 border border-white/10 backdrop-blur-xs text-white/80">
            3D Perspective Hyperspace Simulation • {starCount} Stars
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-muted border border-border">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-mono">Warp Speed:</span>
          {[12, 28, 48, 70].map((s, idx) => (
            <button
              key={s}
              type="button"
              onClick={() => setSpeed(s)}
              className={cn(
                'px-2.5 py-1 rounded-lg text-xs font-mono transition-colors',
                speed === s ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              Warp {idx + 1}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-mono">Star Density:</span>
          {[300, 650, 1000].map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => setStarCount(count)}
              className={cn(
                'px-2 py-0.5 rounded text-xs font-mono transition-colors',
                starCount === count ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {count}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpeedWarpShowcase;
`;export{e as default};