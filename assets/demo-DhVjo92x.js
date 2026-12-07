var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/avatar-stack.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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
import { AvatarStack } from "./easy-avatar-stack";
import { AVATAR_STACK_DEMO_ITEMS } from './demo-data';

export const AvatarStackShowcase: React.FC = () => {
  const [size, setSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('lg');
  const [overlap, setOverlap] = useState<'sm' | 'md' | 'lg'>('md');
  const [max, setMax] = useState<number>(5);

  return (
    <div className="py-10 flex flex-col items-center justify-center gap-8 w-full max-w-lg mx-auto">
      <div className="p-8 rounded-2xl bg-muted/60 border border-border flex items-center justify-center min-h-[140px] w-full shadow-inner">
        <AvatarStack
          avatars={AVATAR_STACK_DEMO_ITEMS}
          size={size}
          overlap={overlap}
          max={max}
          showTooltip={true}
          showCount={true}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
        <div className="flex items-center gap-1.5 bg-muted border border-border p-1 rounded-xl">
          <span className="px-2 font-mono text-[10px] text-muted-foreground">Size:</span>
          {(['sm', 'md', 'lg', 'xl'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={cn(
                'px-2.5 py-1 rounded-lg font-medium transition-colors',
                size === s ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {s.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 bg-muted border border-border p-1 rounded-xl">
          <span className="px-2 font-mono text-[10px] text-muted-foreground">Overlap:</span>
          {(['sm', 'md', 'lg'] as const).map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => setOverlap(o)}
              className={cn(
                'px-2.5 py-1 rounded-lg font-medium transition-colors',
                overlap === o ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {o.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 bg-muted border border-border p-1 rounded-xl">
          <span className="px-2 font-mono text-[10px] text-muted-foreground">Max:</span>
          {[3, 4, 5, 6].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMax(m)}
              className={cn(
                'px-2.5 py-1 rounded-lg font-medium transition-colors',
                max === m ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AvatarStackShowcase;
`;export{e as default};