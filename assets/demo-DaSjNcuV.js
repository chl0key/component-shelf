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

import React from 'react';
import { Layers } from 'lucide-react';

// =============================================================================
// 13. STICKY PAGES LIVE SHOWCASE
// =============================================================================

const StickyPagesLiveShowcase: React.FC = () => {
  return (
    <div className="w-full flex flex-col gap-4">
      {/* Overview Info Header */}
      <div className="p-2.5 sm:p-3 rounded-xl bg-[#202020] border border-[#363636] text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[#A3A3A3] text-[11px] sm:text-xs">
          <Layers className="w-4 h-4 text-white shrink-0" />
          <span>Pure Static CSS Stacking · Native browser scrolling with physical shadows</span>
        </div>
        <span className="text-[10px] sm:text-[11px] font-mono text-[#737373] self-end sm:self-auto">position: sticky</span>
      </div>

      {/* Scoped Sticky Container Demo */}
      <div className="relative w-full h-[400px] sm:h-[460px] overflow-y-auto rounded-2xl border border-[#363636] bg-[#151515] p-3 sm:p-4 select-none scrollbar-thin scrollbar-thumb-zinc-800">
        <div className="space-y-4 pb-20">
          {/* Intro Card */}
          <div className="h-40 sm:h-48 rounded-xl bg-[#202020] border border-[#363636] p-4 sm:p-6 flex flex-col justify-center items-center text-center">
            <span className="text-xs font-mono text-[#737373] uppercase tracking-wider">Scroll Container</span>
            <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F5] mt-1">Scroll Down to Stack Pages</h3>
            <p className="text-xs text-[#A3A3A3] mt-1 max-w-sm">
              Each section locks at the top and stacks over the previous one with elevated top drop shadows.
            </p>
          </div>

          {/* Stacking Page 1 */}
          <div className="sticky top-0 z-10 rounded-2xl bg-[#202020] border border-[#363636] p-5 sm:p-8 shadow-2xl min-h-[260px] sm:min-h-[300px] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#F5F5F5] px-2.5 py-1 rounded-md bg-[#242424] border border-[#363636]">
                01. ARCHITECTURE
              </span>
              <span className="text-xs font-mono text-[#737373]">Engine Layer</span>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5]">High-Performance Sub-system</h3>
              <p className="text-xs sm:text-sm text-[#A3A3A3] mt-2 max-w-md">
                Distributed architecture designed for low-latency web interactions with zero layout shifts.
              </p>
            </div>
          </div>

          {/* Stacking Page 2 */}
          <div className="sticky top-4 z-20 rounded-2xl bg-[#242424] border border-[#363636] p-5 sm:p-8 shadow-2xl min-h-[260px] sm:min-h-[300px] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#F5F5F5] px-2.5 py-1 rounded-md bg-[#2C2C2C] border border-[#363636]">
                02. DESIGN SYSTEM
              </span>
              <span className="text-xs font-mono text-[#737373]">Visual Tokens</span>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5]">Modern Monochromatic Aesthetic</h3>
              <p className="text-xs sm:text-sm text-[#A3A3A3] mt-2 max-w-md">
                Curated typography, precision spring physics, and physical shadow depth.
              </p>
            </div>
          </div>

          {/* Stacking Page 3 */}
          <div className="sticky top-8 z-30 rounded-2xl bg-[#2C2C2C] border border-[#363636] p-5 sm:p-8 shadow-2xl min-h-[260px] sm:min-h-[300px] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#F5F5F5] px-2.5 py-1 rounded-md bg-[#363636] border border-[#4A4A4A]">
                03. PRODUCTION READY
              </span>
              <span className="text-xs font-mono text-[#737373]">Release Flow</span>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5]">Zero Third-Party Lock-in</h3>
              <p className="text-xs sm:text-sm text-[#A3A3A3] mt-2 max-w-md">
                Direct code ownership delivered seamlessly via shadcn CLI with full typing.
              </p>
            </div>
          </div>

          {/* Subsequent Natural Flow Card */}
          <div className="h-36 sm:h-40 rounded-xl bg-[#202020] border border-[#363636] p-4 sm:p-6 flex flex-col justify-center items-center text-center">
            <span className="text-xs font-mono text-[#F5F5F5]">Natural Flow Resumes</span>
            <p className="text-xs text-[#737373] mt-1">Normal page scrolling continues smoothly after stack release.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickyPagesLiveShowcase;
`;export{e as default};