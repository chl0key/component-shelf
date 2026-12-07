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
import { Meteors } from "./easy-meteors";

// =============================================================================
// 8. METEORS LIVE SHOWCASE
// =============================================================================

const MeteorsLiveShowcase: React.FC = () => {
  const [meteorCount, setMeteorCount] = useState(25);
  const [colorPreset, setColorPreset] = useState('#E5E5E5');
  const angle = 215;

  const presets = [
    { label: 'Monochrome Light', head: '#E5E5E5', trail: '#525252' },
    { label: 'Slate Blue', head: '#94A3B8', trail: '#475569' },
    { label: 'Sky Tint', head: '#38BDF8', trail: '#0284C7' },
    { label: 'Amber Tint', head: '#FBBF24', trail: '#D97706' },
  ];

  const currentPreset = presets.find((p) => p.head === colorPreset) || presets[0];

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Control Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-[#202020] border border-[#363636] text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
          <span className="text-[#A3A3A3] font-medium text-[11px] sm:text-xs">Palette:</span>
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 sm:pb-0 scrollbar-none">
            {presets.map((preset) => (
              <button
                key={preset.head}
                type="button"
                onClick={() => setColorPreset(preset.head)}
                className={cn(
                  'px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-medium border whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 shrink-0',
                  colorPreset === preset.head
                    ? 'border-white bg-[#242424] text-[#F5F5F5] shadow-sm'
                    : 'border-[#363636] text-[#A3A3A3] hover:text-white'
                )}
              >
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: preset.head }} />
                <span>{preset.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 text-[#A3A3A3] shrink-0">
          <label className="flex items-center gap-1.5 text-[11px] sm:text-xs">
            <span>Count:</span>
            <input
              type="range"
              min={10}
              max={40}
              value={meteorCount}
              onChange={(e) => setMeteorCount(Number(e.target.value))}
              className="w-16 sm:w-20 accent-white cursor-pointer"
            />
            <span className="font-mono text-[11px] text-[#F5F5F5] w-5">{meteorCount}</span>
          </label>
        </div>
      </div>

      {/* Live Feature Cards with Meteors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative rounded-2xl overflow-hidden bg-[#202020] border border-[#363636] p-6 sm:p-8 shadow-2xl min-h-[240px] sm:min-h-[260px] flex flex-col justify-between select-none">
          <Meteors
            number={meteorCount}
            color={currentPreset.head}
            trailColor={currentPreset.trail}
            angle={angle}
            tailLength={65}
          />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-md border border-[#363636] bg-[#242424]/90 text-[#A3A3A3] backdrop-blur-sm">
              Meteors Stream
            </span>
            <span className="h-2 w-2 rounded-full animate-ping bg-[#E5E5E5]" />
          </div>
          <div className="relative z-10 mt-6">
            <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] tracking-tight">Meteor Stream Engine</h3>
            <p className="text-xs sm:text-sm text-[#A3A3A3] mt-2">
              Hardware-accelerated CSS keyframe streaks streaming seamlessly across cards and hero containers.
            </p>
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden bg-[#242424] border border-[#363636] p-6 sm:p-8 shadow-2xl min-h-[240px] sm:min-h-[260px] flex flex-col justify-between select-none">
          <Meteors
            number={Math.round(meteorCount * 0.7)}
            color={currentPreset.head}
            trailColor={currentPreset.trail}
            angle={angle}
            tailLength={45}
          />
          <div className="relative z-10">
            <span className="text-xs font-mono text-[#737373] uppercase tracking-wider">Card Micro-Motion</span>
            <h4 className="text-lg sm:text-xl font-bold text-[#F5F5F5] mt-1">Zero JavaScript Runtime</h4>
            <p className="text-xs text-[#A3A3A3] mt-2">
              Pure CSS keyframe transforms with randomized distribution and automatic prefers-reduced-motion support.
            </p>
          </div>
          <div className="relative z-10 flex items-center gap-2 pt-4">
            <button
              type="button"
              className="px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer shadow-md"
            >
              Explore Component
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeteorsLiveShowcase;
`;export{e as default};