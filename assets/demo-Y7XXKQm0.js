var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/spotlight-card.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { SpotlightCard } from "./easy-spotlight-card";

export default function Demo() {
return (
        <div className="py-8 flex justify-center">
          <SpotlightCard className="max-w-md w-full p-6 bg-[#0E0E0E] border border-[#1F1F1F]">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-white" />
              <h4 className="text-sm font-semibold text-[#FAFAFA]">Spotlight Shader</h4>
            </div>
            <p className="text-xs text-[#A1A1A1] leading-relaxed mb-4">
              Pointer-aware radial illumination calculating Euclidean coordinates in real time.
            </p>
            <div className="p-3 rounded-lg bg-[#141414] border border-[#1F1F1F] text-xs font-mono text-[#A1A1A1]">
              Coordinates: Hardware Accelerated
            </div>
          </SpotlightCard>
        </div>
      );
}
`;export{e as default};