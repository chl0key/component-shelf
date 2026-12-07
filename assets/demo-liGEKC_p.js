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
import { RotateCw } from 'lucide-react';
import { cn } from "@/lib/utils";
import { GlitchText, type GlitchVariant, type GlitchIntensity, type GlitchTrigger } from "./easy-glitch-text";

// =============================================================================
// 7. GLITCH TEXT LIVE SHOWCASE
// =============================================================================

const GlitchTextLiveShowcase: React.FC = () => {
  const [variant, setVariant] = useState<GlitchVariant>('rgb-split');
  const [trigger, setTrigger] = useState<GlitchTrigger>('continuous');
  const [intensity, setIntensity] = useState<GlitchIntensity>('medium');
  const [text, setText] = useState('EASYUI KINETIC MOTION');
  const [key, setKey] = useState(0);

  const variants: GlitchVariant[] = ['rgb-split', 'slice', 'vhs', 'scramble', 'pulse'];
  const triggers: GlitchTrigger[] = ['continuous', 'hover', 'click'];
  const intensities: GlitchIntensity[] = ['low', 'medium', 'high'];

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Control Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-[#202020] border border-[#363636] text-xs">
        {/* Variant Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#242424] border border-[#363636] overflow-x-auto max-w-full scrollbar-none">
          {variants.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariant(v)}
              className={cn(
                'px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer',
                variant === v
                  ? 'bg-white text-black font-semibold shadow-sm'
                  : 'text-[#A3A3A3] hover:text-white'
              )}
            >
              {v}
            </button>
          ))}
        </div>

        {/* Trigger & Intensity Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#242424] border border-[#363636] overflow-x-auto scrollbar-none">
            {triggers.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTrigger(t)}
                className={cn(
                  'px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer',
                  trigger === t
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-[#A3A3A3] hover:text-white'
                )}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Intensity */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#242424] border border-[#363636] overflow-x-auto scrollbar-none">
            {intensities.map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIntensity(i)}
                className={cn(
                  'px-1.5 sm:px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-medium uppercase whitespace-nowrap transition-all cursor-pointer',
                  intensity === i
                    ? 'bg-white text-black font-semibold'
                    : 'text-[#A3A3A3] hover:text-white'
                )}
              >
                {i}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Editable input */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type text to animate..."
          className="flex-1 px-3 py-2 rounded-xl bg-[#202020] border border-[#363636] text-xs sm:text-sm text-[#F5F5F5] placeholder:text-[#737373] focus:outline-none focus:ring-1 focus:ring-white"
        />
        <button
          type="button"
          onClick={() => setKey((k) => k + 1)}
          className="px-2.5 sm:px-3 py-2 rounded-xl bg-[#202020] border border-[#363636] text-xs text-[#A3A3A3] hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 shrink-0"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Retrigger</span>
        </button>
      </div>

      {/* Live Showcase Box */}
      <div className="relative w-full min-h-[260px] sm:min-h-[280px] rounded-2xl overflow-hidden border border-[#363636] bg-[#151515] flex flex-col items-center justify-center p-4 sm:p-8 text-center select-none shadow-2xl">
        <div className="relative z-10 flex flex-col items-center gap-3 sm:gap-4 max-w-full overflow-hidden">
          <GlitchText
            key={\`\${key}-\${variant}-\${trigger}-\${intensity}\`}
            as="h2"
            text={text || 'EASYUI KINETIC MOTION'}
            variant={variant}
            trigger={trigger}
            intensity={intensity}
            color1="#FFFFFF"
            color2="#737373"
            className="text-2xl sm:text-5xl font-black tracking-widest text-[#F5F5F5] font-mono break-all"
          />
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-mono text-[#A3A3A3]">
            <span className="px-2 py-0.5 rounded bg-[#202020] border border-[#363636] text-[#F5F5F5]">
              variant: {variant}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#202020] border border-[#363636] text-[#F5F5F5]">
              trigger: {trigger}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#202020] border border-[#363636] text-[#F5F5F5]">
              intensity: {intensity}
            </span>
          </div>
          {trigger === 'hover' && (
            <span className="text-[11px] sm:text-xs text-[#737373] font-mono">
              Hover over the text to trigger glitch cycle
            </span>
          )}
          {trigger === 'click' && (
            <span className="text-[11px] sm:text-xs text-[#737373] font-mono">
              Click the text to trigger burst animation
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default GlitchTextLiveShowcase;
`;export{e as default};