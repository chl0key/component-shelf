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
import { Sparkles, ArrowRight } from 'lucide-react';
import { cn } from "@/lib/utils";
import { RainbowButton, type RainbowButtonVariant, type RainbowButtonSize } from "./easy-rainbow-button";

// =============================================================================
// 9. RAINBOW BUTTON LIVE SHOWCASE
// =============================================================================

const RainbowButtonLiveShowcase: React.FC = () => {
  const [variant, setVariant] = useState<RainbowButtonVariant>('default');
  const [size, setSize] = useState<RainbowButtonSize>('default');
  const [speed, setSpeed] = useState(3);
  const [glow, setGlow] = useState(true);
  const [clickCount, setClickCount] = useState(0);

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Control Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-[#202020] border border-[#363636] text-xs">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Variant */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#242424] border border-[#363636]">
            {(['default', 'outline'] as RainbowButtonVariant[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVariant(v)}
                className={cn(
                  'px-2.5 sm:px-3 py-1 rounded-md text-[10px] sm:text-[11px] font-medium transition-all cursor-pointer',
                  variant === v
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-[#A3A3A3] hover:text-white'
                )}
              >
                {v}
              </button>
            ))}
          </div>

          {/* Size */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#242424] border border-[#363636]">
            {(['sm', 'default', 'lg'] as RainbowButtonSize[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={cn(
                  'px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-medium uppercase transition-all cursor-pointer',
                  size === s
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-[#A3A3A3] hover:text-white'
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[#A3A3A3]">
          <label className="flex items-center gap-1.5 cursor-pointer text-[11px] sm:text-xs">
            <input
              type="checkbox"
              checked={glow}
              onChange={(e) => setGlow(e.target.checked)}
              className="rounded accent-white cursor-pointer"
            />
            <span>Ambient Glow</span>
          </label>

          <label className="flex items-center gap-1.5 text-[11px] sm:text-xs">
            <span>Speed:</span>
            <input
              type="range"
              min={1}
              max={6}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-14 sm:w-16 accent-white cursor-pointer"
            />
            <span className="font-mono text-[11px] text-[#F5F5F5] w-4">{speed}s</span>
          </label>
        </div>
      </div>

      {/* Live Interactive Button Showcase */}
      <div className="relative w-full min-h-[260px] sm:min-h-[280px] rounded-2xl overflow-hidden border border-[#363636] bg-[#151515] flex flex-col items-center justify-center p-6 sm:p-8 gap-6 shadow-2xl select-none">
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <RainbowButton
            variant={variant}
            size={size}
            speed={speed}
            glow={glow}
            onClick={() => setClickCount((c) => c + 1)}
          >
            <Sparkles className="w-4 h-4 text-white" />
            <span>Get Unlimited Access</span>
          </RainbowButton>

          <RainbowButton
            variant="outline"
            size={size}
            speed={speed}
            glow={glow}
            onClick={() => setClickCount((c) => c + 1)}
          >
            <span>Explore Documentation</span>
            <ArrowRight className="w-4 h-4" />
          </RainbowButton>
        </div>

        {clickCount > 0 && (
          <span className="text-xs font-mono text-[#F5F5F5] bg-[#242424] border border-[#363636] px-3 py-1 rounded-full">
            Clicked {clickCount} {clickCount === 1 ? 'time' : 'times'}
          </span>
        )}
      </div>
    </div>
  );
};

export default RainbowButtonLiveShowcase;
`;export{e as default};