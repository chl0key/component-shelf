var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/morphing-dialog.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { MorphingDialog } from "./easy-morphing-dialog";

export default function Demo() {
return (
        <div className="py-10 flex flex-col items-center justify-center gap-4">
          <MorphingDialog
            id="detail-morph"
            title="Authentication Settings"
            subtitle="Configure multi-factor tokens and OAuth2 providers."
            trigger={(open: () => void) => (
              <button
                onClick={open}
                className="px-5 py-2.5 rounded-xl bg-[#141414] border border-[#1F1F1F] hover:border-[#4A4A4A] text-xs font-medium text-[#FAFAFA] transition-all cursor-pointer"
              >
                Open Morphing Dialog
              </button>
            )}
          >
            <div className="p-4 rounded-xl bg-[#141414] border border-[#1F1F1F] text-xs text-[#A1A1A1]">
              Continuous layoutId expansion without jarring modal popping.
            </div>
          </MorphingDialog>
          <p className="text-xs text-[#6B6B6B]">Click trigger to see smooth shared layout transition</p>
        </div>
      );
}
`;export{e as default};