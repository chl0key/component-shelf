var e=`"use client";

// From beUI (https://beui.dev/charts/line-chart), MIT. Copyright (c) 2026 Saurabh Chauhan.
// Adapted for Chloe's component shelf: @/ imports point at files in this folder (cn stays at @/lib/utils); file renamed line-chart.tsx -> beui-line-chart.tsx.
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

// beui.dev/charts/line-chart

import { cn } from "@/lib/utils";
import { LineChartContext, type LineChartProps, useLineChartModel } from "./charts/line-chart/context";
import { LineChartLegend } from "./charts/line-chart/legend";
import { LineChartPlot } from "./charts/line-chart/plot";
import { LineChartTooltip } from "./charts/line-chart/tooltip";
import { XYDataTable } from "./charts/xy/data-table";

/** Compose Plot, Tooltip and Legend, or omit children for the complete chart. */
export function LineChart({
  series,
  categories,
  variant,
  curve,
  domain,
  activeId,
  defaultActiveId,
  onActiveChange,
  hiddenSeries,
  defaultHiddenSeries,
  onHiddenSeriesChange,
  formatValue,
  formatTick,
  label,
  status,
  loadingLabel,
  labels,
  children,
  className,
  ...props
}: LineChartProps) {
  const model = useLineChartModel({
    series,
    categories,
    variant,
    curve,
    domain,
    activeId,
    defaultActiveId,
    onActiveChange,
    hiddenSeries,
    defaultHiddenSeries,
    onHiddenSeriesChange,
    formatValue,
    formatTick,
    label,
    status,
    loadingLabel,
    labels,
  });
  return (
    <LineChartContext.Provider value={model}>
      <section
        aria-label={model.label}
        aria-busy={model.loading || undefined}
        {...props}
        data-slot="line-chart"
        className={cn("w-full min-w-0 space-y-3", className)}
      >
        {children === undefined ? (
          <>
            <LineChartPlot />
            <LineChartTooltip />
            {model.rows.length > 1 ? <LineChartLegend /> : null}
          </>
        ) : (
          children
        )}
        {/* Placeholder or stale values are not data yet. */}
        {model.loading ? null : (
          <XYDataTable
            label={model.label}
            rows={model.rows}
            categories={model.categories}
            formatValue={model.formatValue}
            t={model.xy}
          />
        )}
      </section>
    </LineChartContext.Provider>
  );
}

export type { LineChartMessages, LineChartProps } from "./charts/line-chart/context";
export { lineChartMessages, useLineChart } from "./charts/line-chart/context";
export type { LineChartLegendProps } from "./charts/line-chart/legend";
export { LineChartLegend } from "./charts/line-chart/legend";
export type { LineChartPlotProps } from "./charts/line-chart/plot";
export { LineChartPlot } from "./charts/line-chart/plot";
export type { LineChartTooltipData, LineChartTooltipProps } from "./charts/line-chart/tooltip";
export { LineChartTooltip } from "./charts/line-chart/tooltip";
export type { XYChartMessages } from "./charts/xy/messages";
export { xyChartMessages } from "./charts/xy/messages";
export type { XYSeries as LineChartSeries } from "./charts/xy/model";
export type { XYCurve as LineChartCurve } from "./charts/xy/path";
`;export{e as default};