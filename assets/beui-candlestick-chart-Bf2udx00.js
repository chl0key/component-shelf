var e=`"use client";

// From beUI (https://beui.dev/charts/candlestick-chart), MIT. Copyright (c) 2026 Saurabh Chauhan.
// Adapted for Chloe's component shelf: @/ imports point at files in this folder (cn stays at @/lib/utils); file renamed candlestick-chart.tsx -> beui-candlestick-chart.tsx.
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

// beui.dev/charts/candlestick-chart

import { cn } from "@/lib/utils";
import {
  type CandlestickChartProps,
  CandlestickContext,
  useCandlestickModel,
} from "./charts/candlestick-chart/context";
import { CandlestickChartLegend } from "./charts/candlestick-chart/legend";
import { CandlestickChartPlot } from "./charts/candlestick-chart/plot";

/**
 * OHLC candles with volume, a last-price line, and a crosshair readout.
 *
 * \`\`\`tsx
 * <CandlestickChart candles={candles} lastPrice={last} formatPrice={usd}>
 *   <CandlestickChartLegend />
 *   <CandlestickChartPlot height={360} />
 * </CandlestickChart>
 * \`\`\`
 */
export function CandlestickChart({
  className,
  children,
  ...props
}: CandlestickChartProps) {
  const model = useCandlestickModel(props);
  return (
    <CandlestickContext.Provider value={model}>
      <div className={cn("w-full", className)}>
        {children ?? (
          <div className="grid gap-3">
            <CandlestickChartLegend />
            <CandlestickChartPlot />
          </div>
        )}
      </div>
    </CandlestickContext.Provider>
  );
}

export {
  type Candle,
  type CandlestickChartMessages,
  type CandlestickChartProps,
  candlestickChartMessages,
  useCandlestickChart,
} from "./charts/candlestick-chart/context";
export {
  CandlestickChartLegend,
  type CandlestickChartLegendProps,
} from "./charts/candlestick-chart/legend";
export {
  CandlestickChartPlot,
  type CandlestickChartPlotProps,
} from "./charts/candlestick-chart/plot";
`;export{e as default};