var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/car-smoke-page-transition.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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
import { CarSmokePageTransition } from "./easy-car-smoke-page-transition";

export const CarSmokePageTransitionShowcase: React.FC = () => {
  const [direction, setDirection] = useState<'left-to-right' | 'right-to-left'>('left-to-right');
  const [smokeDensity, setSmokeDensity] = useState<'low' | 'medium' | 'high'>('medium');
  const [carSize, setCarSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [status, setStatus] = useState<string | null>(null);

  const handleComplete = () => {
    setStatus('Transition completed');
    setTimeout(() => setStatus(null), 2500);
  };

  return (
    <div className="py-12 sm:py-16 flex flex-col items-center justify-center gap-8 w-full select-none px-4">
      {/* Central Interactive Trigger */}
      <div className="flex flex-col items-center gap-3">
        <CarSmokePageTransition
          direction={direction}
          smokeDensity={smokeDensity}
          carSize={carSize}
          onTransitionComplete={handleComplete}
        >
          <button
            type="button"
            className="px-6 py-3 rounded-xl bg-foreground text-background font-medium text-xs sm:text-sm tracking-tight hover:opacity-90 active:scale-95 transition-all shadow-md cursor-pointer flex items-center gap-2"
          >
            <span>Launch Transition</span>
            <span className="font-mono text-xs opacity-60">→</span>
          </button>
        </CarSmokePageTransition>

        <span className="text-xs font-mono text-muted-foreground transition-opacity duration-200">
          {status ? (
            <span className="text-emerald-400">✓ {status}</span>
          ) : (
            'Click to trigger Ferrari drift & smoke transition'
          )}
        </span>
      </div>

      {/* Minimal EasyUI Inline Segmented Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3 p-1.5 rounded-2xl bg-muted border border-border text-xs font-mono">
        {/* Direction Toggle */}
        <div className="flex items-center p-0.5 rounded-xl bg-card border border-border">
          {(['left-to-right', 'right-to-left'] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => setDirection(dir)}
              className={cn(
                'px-2.5 py-1 rounded-lg text-[11px] transition-colors cursor-pointer',
                direction === dir
                  ? 'bg-foreground text-background font-semibold shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {dir === 'left-to-right' ? 'LTR' : 'RTL'}
            </button>
          ))}
        </div>

        <div className="w-px h-4 bg-border hidden sm:block" />

        {/* Smoke Density */}
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-muted-foreground uppercase px-1">Smoke</span>
          <div className="flex items-center p-0.5 rounded-xl bg-card border border-border">
            {(['low', 'medium', 'high'] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setSmokeDensity(d)}
                className={cn(
                  'px-2 py-1 rounded-lg text-[11px] capitalize transition-colors cursor-pointer',
                  smokeDensity === d
                    ? 'bg-foreground text-background font-semibold shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="w-px h-4 bg-border hidden sm:block" />

        {/* Scale */}
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-muted-foreground uppercase px-1">Size</span>
          <div className="flex items-center p-0.5 rounded-xl bg-card border border-border">
            {(['sm', 'md', 'lg'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setCarSize(s)}
                className={cn(
                  'px-2 py-1 rounded-lg text-[11px] uppercase transition-colors cursor-pointer',
                  carSize === s
                    ? 'bg-foreground text-background font-semibold shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarSmokePageTransitionShowcase;
`;export{e as default};