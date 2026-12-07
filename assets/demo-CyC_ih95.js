var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/bar-chart.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { BarChart } from "./easy-bar-chart";
import { useState } from 'react';
import { ChartCard, SegmentedControl, fullFmt } from "./chart-primitives";
import { CHART_BARS, CHART_SERIES } from './chart-demo-data';

export default function Demo() {
  const [variant, setVariant] = useState<'grouped' | 'stacked'>('grouped');

  return (
    <div className="w-full max-w-3xl">
      <ChartCard
        title="Requests by platform"
        description="Monthly volume, last 12 months"
        actions={
          <SegmentedControl
            label="Bar layout"
            value={variant}
            onChange={setVariant}
            options={[
              { value: 'grouped', label: 'Grouped' },
              { value: 'stacked', label: 'Stacked' },
            ]}
          />
        }
      >
        <BarChart
          data={CHART_BARS}
          series={CHART_SERIES}
          variant={variant}
          height={260}
          formatValue={(n: number) => \`\${fullFmt.format(n)} req\`}
        />
      </ChartCard>
    </div>
  );
}
`;export{e as default};