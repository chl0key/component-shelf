var e=`"use client";

// From beUI (https://beui.dev/charts/donut-chart), MIT. Copyright (c) 2026 Saurabh Chauhan.
// Adapted for Chloe's component shelf: @/ imports point at files in this folder (cn stays at @/lib/utils); file renamed donut-chart.tsx -> beui-donut-chart.tsx.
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

// beui.dev/charts/donut-chart

import { cn } from "@/lib/utils";
import { DonutChartCenter } from "./charts/donut-chart/center";
import { type DonutChartProps, DonutContext, useDonutModel } from "./charts/donut-chart/context";
import { DonutChartLegend } from "./charts/donut-chart/legend";
import { DonutChartPlot } from "./charts/donut-chart/plot";

/**
 * A ring of rounded segments with a linked center readout and legend.
 *
 * \`\`\`tsx
 * <DonutChart segments={segments} formatValue={usd}>
 *   <DonutChartPlot>
 *     <DonutChartCenter totalLabel="Monthly revenue" />
 *   </DonutChartPlot>
 *   <DonutChartLegend />
 * </DonutChart>
 * \`\`\`
 */
export function DonutChart({ className, children, ...props }: DonutChartProps) {
  const model = useDonutModel(props);
  return (
    <DonutContext.Provider value={model}>
      <div className={cn("w-full", className)}>
        {children ?? (
          <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,16rem)_1fr]">
            <DonutChartPlot>
              <DonutChartCenter />
            </DonutChartPlot>
            <DonutChartLegend />
          </div>
        )}
      </div>
    </DonutContext.Provider>
  );
}

export { DonutChartCenter, type DonutChartCenterProps } from "./charts/donut-chart/center";
export {
  type DonutChartMessages,
  type DonutChartProps,
  donutChartMessages,
  useDonutChart,
} from "./charts/donut-chart/context";
export { DonutChartLegend, type DonutChartLegendProps } from "./charts/donut-chart/legend";
export type { DonutSegment, PlacedSegment as DonutPlacedSegment } from "./charts/donut-chart/model";
export { DonutChartPlot, type DonutChartPlotProps } from "./charts/donut-chart/plot";
`;export{e as default};