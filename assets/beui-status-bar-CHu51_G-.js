var e=`"use client";

// From beUI (https://beui.dev/charts/status-bar), MIT. Copyright (c) 2026 Saurabh Chauhan.
// Adapted for Chloe's component shelf: @/ imports point at files in this folder (cn stays at @/lib/utils); file renamed status-bar.tsx -> beui-status-bar.tsx.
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

// beui.dev/charts/status-bar

import { cn } from "@/lib/utils";
import { StatusBarContext, type StatusBarProps, useStatusBarModel } from "./charts/status-bar/context";
import { StatusBarLegend } from "./charts/status-bar/legend";
import { StatusBarPlot } from "./charts/status-bar/plot";
import { StatusBarTooltip } from "./charts/status-bar/tooltip";

/** Compose Plot, Tooltip, and Legend, or omit children for the complete chart. */
export function StatusBar({
  data,
  statuses,
  label,
  activeId,
  defaultActiveId,
  onActiveChange,
  labels,
  children,
  className,
  ...props
}: StatusBarProps) {
  const model = useStatusBarModel({
    data,
    statuses,
    label,
    activeId,
    defaultActiveId,
    onActiveChange,
    labels,
  });
  const { t } = model;
  return (
    <StatusBarContext.Provider value={model}>
      <section
        aria-label={model.label}
        {...props}
        data-slot="status-bar"
        className={cn("min-w-0 w-full space-y-3", className)}
      >
        {children === undefined ? (
          <>
            <StatusBarPlot />
            <StatusBarTooltip />
            <StatusBarLegend />
          </>
        ) : (
          children
        )}
        {/* Color is never the only way to read the history. The complete data
            stays available to screen readers without dozens of tab stops. */}
        <div className="sr-only">
          <table>
            <caption>{t("tableCaption", { label: model.label })}</caption>
            <thead>
              <tr>
                <th scope="col">{t("period")}</th>
                <th scope="col">{t("status")}</th>
                <th scope="col">{t("details")}</th>
              </tr>
            </thead>
            <tbody>
              {model.rows.map(({ datum, status }) => (
                <tr key={datum.id}>
                  <th scope="row">{datum.label}</th>
                  <td>{status.label}</td>
                  <td>{datum.description ?? ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </StatusBarContext.Provider>
  );
}

export type { StatusBarDatum, StatusBarProps, StatusBarStatus } from "./charts/status-bar/context";
export { STATUS_BAR_STATUSES, useStatusBar } from "./charts/status-bar/context";
export type { StatusBarLegendProps } from "./charts/status-bar/legend";
export { StatusBarLegend } from "./charts/status-bar/legend";
export { type StatusBarMessages, statusBarMessages } from "./charts/status-bar/messages";
export type { StatusBarPlotProps } from "./charts/status-bar/plot";
export { StatusBarPlot } from "./charts/status-bar/plot";
export type { StatusBarTooltipData, StatusBarTooltipProps } from "./charts/status-bar/tooltip";
export { StatusBarTooltip } from "./charts/status-bar/tooltip";
`;export{e as default};