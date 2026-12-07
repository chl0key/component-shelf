var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/gooey-popover.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: based on the upstream docs example; imports point at files on this shelf.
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

import GooeyPopover from "./smooth-gooey-popover";

export default function GooeyPopoverDemo() {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-end gap-8 p-8 pb-16">
      <GooeyPopover contentWidth={260}>
        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <button
              className="rounded-lg bg-white/10 px-3 py-1.5 text-sm text-white transition-colors hover:bg-white/20"
              type="button"
            >
              Cancel
            </button>
            <button
              className="rounded-lg bg-white px-3 py-1.5 text-neutral-900 text-sm transition-colors hover:bg-white/90"
              type="button"
            >
              Confirm
            </button>
          </div>
        </div>
      </GooeyPopover>
    </div>
  );
}
`;export{e as default};