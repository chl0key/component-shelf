var e=`"use client";

// From beUI (https://beui.dev/charts/bar-chart), MIT. Copyright (c) 2026 Saurabh Chauhan.
// Adapted for Chloe's component shelf: @/ imports point at files in this folder (cn stays at @/lib/utils); file renamed bar-chart.tsx -> beui-bar-chart.tsx.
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

// beui.dev/charts/bar-chart

import { cn } from "@/lib/utils";
import { BarChartContext, type BarChartProps, useBarChartModel } from "./charts/bar-chart/context";
import { BarChartLegend } from "./charts/bar-chart/legend";
import { BarChartPlot } from "./charts/bar-chart/plot";
import { BarChartTooltip } from "./charts/bar-chart/tooltip";
import { XYDataTable } from "./charts/xy/data-table";

/** Compose Plot, Tooltip and Legend, or omit children for the complete chart. */
export function BarChart({
  series,
  categories,
  layout,
  orientation,
  sort,
  max,
  activeId,
  defaultActiveId,
  onActiveChange,
  hiddenSeries,
  defaultHiddenSeries,
  onHiddenSeriesChange,
  formatValue,
  formatTick,
  label,
  labels,
  children,
  className,
  ...props
}: BarChartProps) {
  const model = useBarChartModel({
    series,
    categories,
    layout,
    orientation,
    sort,
    max,
    activeId,
    defaultActiveId,
    onActiveChange,
    hiddenSeries,
    defaultHiddenSeries,
    onHiddenSeriesChange,
    formatValue,
    formatTick,
    label,
    labels,
  });
  return (
    <BarChartContext.Provider value={model}>
      <section
        aria-label={model.label}
        {...props}
        data-slot="bar-chart"
        className={cn("w-full min-w-0 space-y-3", className)}
      >
        {children === undefined ? (
          <>
            <BarChartPlot />
            <BarChartTooltip />
            {model.rows.length > 1 ? <BarChartLegend /> : null}
          </>
        ) : (
          children
        )}
        <XYDataTable
          label={model.label}
          rows={model.rows}
          categories={model.categories}
          formatValue={model.formatValue}
          t={model.xy}
        />
      </section>
    </BarChartContext.Provider>
  );
}

export type { BarChartMessages, BarChartProps } from "./charts/bar-chart/context";
export { barChartMessages, useBarChart } from "./charts/bar-chart/context";
export type { BarChartLegendProps } from "./charts/bar-chart/legend";
export { BarChartLegend } from "./charts/bar-chart/legend";
export type { BarChartPlotProps } from "./charts/bar-chart/plot";
export { BarChartPlot } from "./charts/bar-chart/plot";
export type { BarChartTooltipData, BarChartTooltipProps } from "./charts/bar-chart/tooltip";
export { BarChartTooltip } from "./charts/bar-chart/tooltip";
export type { XYChartMessages } from "./charts/xy/messages";
export { xyChartMessages } from "./charts/xy/messages";
export type { XYSeries as BarChartSeries } from "./charts/xy/model";
`;export{e as default};