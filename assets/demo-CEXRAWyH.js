var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/contribution-graph.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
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

import {
  type ContributionData,
  ContributionGraph,
} from "./smooth-contribution-graph";

const YEAR = 2025;
const data: ContributionData[] = Array.from({ length: 365 }, (_, index) => {
  const count = index % 7 < 2 ? 0 : (index * 13 + Math.floor(index / 7)) % 16;
  return {
    count,
    date: new Date(Date.UTC(YEAR, 0, index + 1)).toISOString().slice(0, 10),
    level: count === 0 ? 0 : Math.min(4, Math.ceil(count / 4)),
  };
});

export function ContributionGraphDemo() {
  return (
    <ContributionGraph
      className="w-full"
      data={data}
      showLegend
      showTooltips
      year={YEAR}
    />
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <ContributionGraphDemo />
    </div>
  );
}
`;export{e as default};