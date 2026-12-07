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
import { Sparkles } from 'lucide-react';
import { cn } from "@/lib/utils";
import { SparklesCore, type SparkleShape, type SparkleCursorMode } from "./easy-sparkles-core";

// =============================================================================
// 12. SPARKLES CORE LIVE SHOWCASE
// =============================================================================

const SparklesCoreLiveShowcase: React.FC = () => {
  const [shape, setShape] = useState<SparkleShape>('mixed');
  const [cursorMode, setCursorMode] = useState<SparkleCursorMode>('repulse');
  const [density, setDensity] = useState(110);
  const twinkleSpeed = 1;

  const shapes: SparkleShape[] = ['circle', 'star', 'cross', 'mixed'];
  const cursorModes: SparkleCursorMode[] = ['repulse', 'attract', 'sparkle', 'none'];

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Control Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-[#202020] border border-[#363636] text-xs">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Shape Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#242424] border border-[#363636] overflow-x-auto max-w-full scrollbar-none">
            {shapes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setShape(s)}
                className={cn(
                  'px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-medium uppercase whitespace-nowrap transition-all cursor-pointer',
                  shape === s
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-[#A3A3A3] hover:text-white'
                )}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Cursor Mode */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#242424] border border-[#363636] overflow-x-auto max-w-full scrollbar-none">
            {cursorModes.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setCursorMode(m)}
                className={cn(
                  'px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer',
                  cursorMode === m
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-[#A3A3A3] hover:text-white'
                )}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 text-[#A3A3A3] shrink-0">
          <label className="flex items-center gap-1.5 text-[11px] sm:text-xs">
            <span>Density:</span>
            <input
              type="range"
              min={50}
              max={180}
              value={density}
              onChange={(e) => setDensity(Number(e.target.value))}
              className="w-16 accent-white cursor-pointer"
            />
            <span className="font-mono text-[11px] text-[#F5F5F5] w-6">{density}</span>
          </label>
        </div>
      </div>

      {/* Live Sparkles Canvas Box */}
      <div className="relative w-full h-[340px] sm:h-[380px] rounded-2xl overflow-hidden border border-[#363636] bg-[#151515] flex items-center justify-center shadow-2xl select-none">
        <SparklesCore
          background="#151515"
          minSize={0.6}
          maxSize={2.4}
          particleDensity={density}
          particleShape={shape}
          cursorMode={cursorMode}
          twinkleSpeed={twinkleSpeed}
          particleColors={['#FFFFFF', '#E5E5E5', '#D4D4D4', '#A3A3A3', '#737373']}
          className="w-full h-full"
        >
          <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 text-center pointer-events-none max-w-lg mx-auto">
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#A3A3A3] bg-[#242424]/90 border border-[#363636] px-2.5 sm:px-3 py-1 rounded-md mb-2 sm:mb-3 backdrop-blur-md shadow-sm">
              Particle Sparkles Engine
            </span>
            <h2 className="text-2xl sm:text-5xl font-bold text-[#F5F5F5] tracking-tight">
              Sparkles Core
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-[#A3A3A3] max-w-sm">
              Multi-shape geometry, continuous twinkling phase modulation, and cursor repulsion dynamics.
            </p>
          </div>
        </SparklesCore>
      </div>
    </div>
  );
};

export default SparklesCoreLiveShowcase;
`;export{e as default};