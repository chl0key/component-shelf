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
import { DotShader } from "./easy-dot-shader";

// =============================================================================
// 6. DOT SHADER LIVE SHOWCASE
// =============================================================================

const DotShaderLiveShowcase: React.FC = () => {
  const [accentColor, setAccentColor] = useState('#F5F5F5');
  const [spacing, setSpacing] = useState(20);
  const [cursorRadius, setCursorRadius] = useState(160);
  const dotSize = 1.5;
  const distortionStrength = 0.4;

  const colorPresets = [
    { label: 'White', value: '#F5F5F5' },
    { label: 'Neutral Gray', value: '#A3A3A3' },
    { label: 'Cyan Tint', value: '#00F0FF' },
    { label: 'Emerald Tint', value: '#10B981' },
    { label: 'Amber Tint', value: '#F59E0B' },
  ];

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Control Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-[#202020] border border-[#363636] text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[#A3A3A3] font-medium text-[11px] sm:text-xs">Accent:</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {colorPresets.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setAccentColor(preset.value)}
                className={cn(
                  'w-5 h-5 rounded-full border transition-all cursor-pointer',
                  accentColor === preset.value
                    ? 'scale-110 ring-2 ring-white/50 border-white'
                    : 'border-white/20 opacity-70 hover:opacity-100'
                )}
                style={{ backgroundColor: preset.value }}
                title={preset.label}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[#A3A3A3]">
          <label className="flex items-center gap-1.5 text-[11px] sm:text-xs">
            <span>Spacing:</span>
            <input
              type="range"
              min={14}
              max={30}
              value={spacing}
              onChange={(e) => setSpacing(Number(e.target.value))}
              className="w-16 sm:w-20 accent-white cursor-pointer"
            />
            <span className="font-mono text-[11px] text-[#F5F5F5] w-5">{spacing}</span>
          </label>

          <label className="flex items-center gap-1.5 text-[11px] sm:text-xs">
            <span>Radius:</span>
            <input
              type="range"
              min={100}
              max={240}
              value={cursorRadius}
              onChange={(e) => setCursorRadius(Number(e.target.value))}
              className="w-16 sm:w-20 accent-white cursor-pointer"
            />
            <span className="font-mono text-[11px] text-[#F5F5F5] w-6">{cursorRadius}</span>
          </label>
        </div>
      </div>

      {/* Live Interactive Canvas */}
      <div className="relative w-full h-[380px] rounded-2xl overflow-hidden border border-[#363636] bg-[#151515] shadow-2xl">
        <DotShader
          dotColor="rgba(255, 255, 255, 0.14)"
          accentColor={accentColor}
          spacing={spacing}
          dotSize={dotSize}
          cursorRadius={cursorRadius}
          distortionStrength={distortionStrength}
          maxScale={2.4}
          className="h-full w-full flex items-center justify-center"
        >
          <div className="relative z-10 flex flex-col items-center justify-center text-center p-6 max-w-lg mx-auto pointer-events-none select-none">
            <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-md border border-[#363636] bg-[#242424]/90 text-[#A3A3A3] mb-3 backdrop-blur-md shadow-sm">
              Point Primitive Dot Matrix
            </span>
            <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
              Interactive Dot Shader
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#A3A3A3] max-w-md">
              Move your pointer across the canvas to experience magnetic cursor repulsion and proximity illumination.
            </p>
          </div>
        </DotShader>
      </div>
    </div>
  );
};

export default DotShaderLiveShowcase;
`;export{e as default};