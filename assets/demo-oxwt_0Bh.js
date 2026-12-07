var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/typewriter-button.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { TypewriterButton } from "./easy-typewriter-button";

export default function Demo() {
return (
        <div className="py-12 flex flex-col items-center justify-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-4 sm:p-8 rounded-2xl bg-[#0E0E0E] border border-[#1F1F1F] max-w-full shadow-md">
            <TypewriterButton
              soundEnabled
              variant="primary"
              charDuration={65}
            >
              npx easyui add button
            </TypewriterButton>
            <TypewriterButton
              key="k-sec"
              soundEnabled
              variant="secondary"
              charDuration={50}
            >
              git push origin main
            </TypewriterButton>
          </div>
          <p className="text-xs text-[#6B6B6B]">Click buttons to test typewriter text reveal + Web Audio mechanical clicks</p>
        </div>
      );
}
`;export{e as default};