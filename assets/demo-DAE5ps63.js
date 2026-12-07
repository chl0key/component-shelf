var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/skeleton.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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
import { Skeleton, SkeletonText, SkeletonAvatar, SkeletonReveal } from "./easy-skeleton";

export const SkeletonDemo: React.FC = () => {
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-4 w-full max-w-md">
      <button
        type="button"
        onClick={() => setLoading((l) => !l)}
        className="h-8 px-4 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-medium cursor-pointer transition hover:opacity-90"
      >
        {loading ? 'Show real content (un-blur & rise)' : 'Simulate loading skeleton'}
      </button>

      <div className="w-full rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5 shadow-xs">
        <SkeletonReveal
          loading={loading}
          skeleton={
            <div className="flex items-center gap-3">
              <SkeletonAvatar size={48} />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-2/3" />
                <SkeletonText lines={2} />
              </div>
            </div>
          }
        >
          <div className="flex items-center gap-3">
            <div className="size-12 shrink-0 rounded-full bg-gradient-to-tr from-violet-500 to-indigo-500 flex items-center justify-center text-white font-semibold text-sm">
              EU
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-semibold text-[var(--foreground)]">EasyUI Studio</h4>
              <p className="text-xs text-[var(--muted-foreground)]">Lead Design Engineer &bull; Batch 2</p>
              <p className="text-xs text-[var(--muted-foreground)] mt-1">Loaded state with gentle un-blur</p>
            </div>
          </div>
        </SkeletonReveal>
      </div>
    </div>
  );
};

export default SkeletonDemo;
`;export{e as default};