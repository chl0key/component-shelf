var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/glyph-matrix.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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
import { GlyphMatrix } from "./easy-glyph-matrix";

export const GlyphMatrixShowcase: React.FC = () => {
  const [color, setColor] = useState('#00FF66');
  const [speed, setSpeed] = useState(1.2);
  const [isPaused, setIsPaused] = useState(false);

  const colors = [
    { name: 'Matrix Green', value: '#00FF66' },
    { name: 'Cyber Cyan', value: '#00E5FF' },
    { name: 'Neon Pink', value: '#FF007F' },
    { name: 'Amber Gold', value: '#FFB000' },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-4">
      <div className="relative h-[380px] sm:h-[440px] w-full overflow-hidden rounded-2xl border border-border bg-[#050505] shadow-2xl">
        <GlyphMatrix
          color={color}
          headColor="#FFFFFF"
          speed={speed}
          paused={isPaused}
          interactive={true}
          className="absolute inset-0 h-full w-full"
        >
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4 pointer-events-none">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono drop-shadow-md">
              Wake up, Neo...
            </h3>
            <p className="text-xs sm:text-sm mt-3 font-mono px-3 py-1 rounded-full bg-black/60 border border-white/10 backdrop-blur-xs text-white/80">
              Interactive Canvas • Move cursor to scatter glyphs
            </p>
          </div>
        </GlyphMatrix>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-muted border border-border">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-mono">Color:</span>
          {colors.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setColor(c.value)}
              className={cn(
                'w-6 h-6 rounded-full border-2 transition-transform',
                color === c.value ? 'scale-110 border-white ring-2 ring-white/20' : 'border-transparent opacity-70 hover:opacity-100'
              )}
              style={{ backgroundColor: c.value }}
              title={c.name}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            className="px-3 py-1 rounded-lg bg-card border border-border text-xs font-mono text-foreground hover:bg-foreground transition-colors"
          >
            {isPaused ? '▶ Resume' : '⏸ Pause'}
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-mono">Speed:</span>
            {[0.8, 1.2, 2.0].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={cn(
                  'px-2 py-0.5 rounded text-xs font-mono transition-colors',
                  speed === s ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlyphMatrixShowcase;
`;export{e as default};