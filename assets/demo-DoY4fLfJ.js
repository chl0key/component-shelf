var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/sections/NewComponentsShowcase.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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
import { ShootingStars } from "./easy-shooting-stars";

// =============================================================================
// 11. SHOOTING STARS LIVE SHOWCASE
// =============================================================================

const ShootingStarsLiveShowcase: React.FC = () => {
  const [starCount, setStarCount] = useState(120);
  const interval = 1600;
  const [trailColor, setTrailColor] = useState('#E5E5E5');
  const [parallax, setParallax] = useState(true);

  const palettes = [
    { label: 'Neutral Light', color: '#E5E5E5' },
    { label: 'Slate Blue', color: '#94A3B8' },
    { label: 'Sky Tint', color: '#38BDF8' },
    { label: 'Purple Tint', color: '#C084FC' },
  ];

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Control Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-[#202020] border border-[#363636] text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[#A3A3A3] font-medium text-[11px] sm:text-xs">Trail Tint:</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {palettes.map((p) => (
              <button
                key={p.color}
                type="button"
                onClick={() => setTrailColor(p.color)}
                className={cn(
                  'w-5 h-5 rounded-full border transition-all cursor-pointer',
                  trailColor === p.color
                    ? 'scale-110 ring-2 ring-white/50 border-white'
                    : 'border-white/20 opacity-70 hover:opacity-100'
                )}
                style={{ backgroundColor: p.color }}
                title={p.label}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[#A3A3A3]">
          <label className="flex items-center gap-1.5 cursor-pointer text-[11px] sm:text-xs">
            <input
              type="checkbox"
              checked={parallax}
              onChange={(e) => setParallax(e.target.checked)}
              className="rounded accent-white cursor-pointer"
            />
            <span>Mouse Parallax</span>
          </label>

          <label className="flex items-center gap-1.5 text-[11px] sm:text-xs">
            <span>Stars:</span>
            <input
              type="range"
              min={60}
              max={200}
              value={starCount}
              onChange={(e) => setStarCount(Number(e.target.value))}
              className="w-16 accent-white cursor-pointer"
            />
            <span className="font-mono text-[11px] text-[#F5F5F5] w-6">{starCount}</span>
          </label>
        </div>
      </div>

      {/* Live Cosmos Canvas */}
      <div className="relative w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-[#363636] bg-[#151515] shadow-2xl select-none">
        <ShootingStars
          background="#151515"
          starCount={starCount}
          interval={interval}
          starColors={['#FFFFFF', '#E5E5E5', '#D4D4D4', '#A3A3A3']}
          trailColor={trailColor}
          headColor="#FFFFFF"
          nebula={false}
          parallax={parallax}
          clickToSpawn={true}
          className="w-full h-full flex items-center justify-center"
        >
          <div className="relative z-10 flex flex-col items-center justify-center text-center p-4 sm:p-6 max-w-lg mx-auto pointer-events-none">
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#A3A3A3] bg-[#242424]/90 border border-[#363636] px-2.5 sm:px-3 py-1 rounded-md mb-2 sm:mb-3 backdrop-blur-md shadow-sm">
              Celestial Shooting Stars
            </span>
            <h2 className="text-2xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight">
              Shooting Stars Canvas
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-[#A3A3A3] max-w-md">
              Twinkling celestial starfield, smooth linear gradients, and shooting stars with ember stardust shedding.
            </p>
            <span className="mt-3 sm:mt-4 text-[10px] sm:text-[11px] font-mono text-[#A3A3A3] bg-[#202020] border border-[#363636] px-2.5 sm:px-3 py-1 rounded-md">
              Click or tap anywhere to summon a meteor
            </span>
          </div>
        </ShootingStars>
      </div>
    </div>
  );
};

export default ShootingStarsLiveShowcase;
`;export{e as default};