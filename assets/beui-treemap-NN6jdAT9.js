var e=`"use client";

// From beUI (https://beui.dev/charts/treemap), MIT. Copyright (c) 2026 Saurabh Chauhan.
// Adapted for Chloe's component shelf: @/ imports point at files in this folder (cn stays at @/lib/utils); file renamed treemap.tsx -> beui-treemap.tsx.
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

// beui.dev/charts/treemap

import { cn } from "@/lib/utils";
import { TreemapContext, type TreemapProps, useTreemapModel } from "./charts/treemap/context";
import { TreemapLegend } from "./charts/treemap/legend";
import { TreemapPlot } from "./charts/treemap/plot";
import { TreemapTooltip } from "./charts/treemap/tooltip";

/** Compose Plot, Tooltip and Legend, or omit children for the complete chart. */
export function Treemap({
  data,
  label,
  formatValue,
  colors,
  textColor,
  activeId,
  defaultActiveId,
  onActiveChange,
  labels,
  className,
  children,
  ...props
}: TreemapProps) {
  const model = useTreemapModel({
    data,
    label,
    formatValue,
    colors,
    textColor,
    activeId,
    defaultActiveId,
    onActiveChange,
    labels,
  });
  const { t } = model;
  return (
    <TreemapContext.Provider value={model}>
      <section
        aria-label={model.label}
        {...props}
        data-slot="treemap"
        className={cn("min-w-0 w-full space-y-4", className)}
      >
        {children === undefined ? (
          <>
            <TreemapPlot />
            <TreemapTooltip />
            <TreemapLegend />
          </>
        ) : (
          children
        )}
        <div className="sr-only">
          <table>
            <caption>{t("tableCaption", { label: model.label })}</caption>
            <thead>
              <tr>
                <th scope="col">{t("item")}</th>
                <th scope="col">{t("value")}</th>
                <th scope="col">{t("share")}</th>
                <th scope="col">{t("details")}</th>
              </tr>
            </thead>
            <tbody>
              {model.items.map((item) => (
                <tr key={item.id}>
                  <th scope="row">{item.path.join(" / ")}</th>
                  <td>{model.formatValue(item.value)}</td>
                  <td>{(item.share * 100).toFixed(1)}%</td>
                  <td>{item.description ?? ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </TreemapContext.Provider>
  );
}

export type { TreemapProps } from "./charts/treemap/context";
export { useTreemap } from "./charts/treemap/context";
export type { TreemapLegendProps } from "./charts/treemap/legend";
export { TreemapLegend } from "./charts/treemap/legend";
export { type TreemapMessages, treemapMessages } from "./charts/treemap/messages";
export type {
  TreemapGroup,
  TreemapItem,
  TreemapLeaf,
  TreemapNode,
  TreemapTile,
} from "./charts/treemap/model";
export type { TreemapPlotProps } from "./charts/treemap/plot";
export { TreemapPlot } from "./charts/treemap/plot";
export type { TreemapTooltipProps } from "./charts/treemap/tooltip";
export { TreemapTooltip } from "./charts/treemap/tooltip";
`;export{e as default};