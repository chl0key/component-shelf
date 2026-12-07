var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/density-lens.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { DensityLens } from "./easy-density-lens";

export default function Demo() {
return (
        <div className="py-4 sm:py-6 w-full max-w-xl mx-auto overflow-hidden">
          <DensityLens lensSize={140} zoomScale={2}>
            <div className="p-4 sm:p-6 md:p-8 rounded-2xl bg-[#0E0E0E] border border-[#1F1F1F] space-y-3 sm:space-y-4 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-[#1F1F1F] pb-2.5">
                <h4 className="text-xs font-semibold text-[#FAFAFA] font-mono leading-tight">
                  Microservice Cluster Topology
                </h4>
                <span className="text-[10px] font-mono text-emerald-400 shrink-0">
                  STATUS: HEALTHY
                </span>
              </div>
              <p className="text-xs text-[#A1A1A1] leading-relaxed break-words">
                Hover your cursor across this surface to inspect sub-pixel details, high-density telemetry data, and underlying node architecture without expanding layout.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-[10px] font-mono text-[#6B6B6B]">
                <div className="p-2 rounded bg-[#141414] border border-[#1F1F1F] truncate text-[#A1A1A1]" title="NODE_US_EAST_1">
                  NODE_US_EAST_1
                </div>
                <div className="p-2 rounded bg-[#141414] border border-[#1F1F1F] truncate text-[#A1A1A1]" title="NODE_EU_CENTRAL">
                  NODE_EU_CENTRAL
                </div>
                <div className="p-2 rounded bg-[#141414] border border-[#1F1F1F] truncate text-[#A1A1A1]" title="NODE_AP_SOUTH">
                  NODE_AP_SOUTH
                </div>
              </div>
            </div>
          </DensityLens>
        </div>
      );
}
`;export{e as default};