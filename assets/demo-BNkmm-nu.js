var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/sparkline.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies; the site shows it inside the StatTiles block, which is not copied, so it sits in a plain labelled tile here.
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

import { Sparkline } from "../diorama-sparkline/diorama-sparkline";

const projects = [12, 18, 15, 24];

export default function Demo() {
  return (
    <div className="diorama-scope w-full max-w-xs">
      <div className="flex items-end justify-between gap-md rounded-md border border-edge-subtle bg-surface p-lg">
        <div className="flex flex-col gap-xs">
          <span className="text-label-sm text-ink-muted">Completed projects</span>
          <span className="text-figure text-ink-primary">24</span>
        </div>
        <Sparkline size="sm" data={projects} label="Completed projects, August to November" description="Rose from 12 in August to 24 in November, with a dip in October." />
      </div>
    </div>
  );
}
`;export{e as default};