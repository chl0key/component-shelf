var e=`"use client";

// From beUI (https://beui.dev/charts/volume-profile), MIT. Copyright (c) 2026 Saurabh Chauhan.
// Adapted for Chloe's component shelf: @/ imports point at files in this folder (cn stays at @/lib/utils); file renamed volume-profile.tsx -> beui-volume-profile.tsx.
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

// beui.dev/charts/volume-profile

import { cn } from "@/lib/utils";
import {
  useVolumeProfileModel,
  VolumeProfileContext,
  type VolumeProfileProps,
} from "./charts/volume-profile/context";
import { VolumeProfilePlot } from "./charts/volume-profile/plot";
import { VolumeProfileSummary } from "./charts/volume-profile/summary";
import { VolumeProfileTooltip } from "./charts/volume-profile/tooltip";

/** Compose Plot, Tooltip and Summary, or omit children for the complete chart. */
export function VolumeProfile({
  data,
  label,
  unit,
  formatPrice,
  formatVolume,
  valueArea,
  color,
  pocColor,
  activeId,
  defaultActiveId,
  onActiveChange,
  labels,
  className,
  children,
  ...props
}: VolumeProfileProps) {
  const model = useVolumeProfileModel({
    data,
    label,
    unit,
    formatPrice,
    formatVolume,
    valueArea,
    color,
    pocColor,
    activeId,
    defaultActiveId,
    onActiveChange,
    labels,
  });
  return (
    <VolumeProfileContext.Provider value={model}>
      <section
        aria-label={model.label}
        {...props}
        data-slot="volume-profile"
        className={cn("min-w-0 w-full space-y-5", className)}
      >
        {children === undefined ? (
          <>
            <VolumeProfilePlot />
            <VolumeProfileTooltip />
            <VolumeProfileSummary />
          </>
        ) : (
          children
        )}
        <div className="sr-only">
          <table>
            <caption>{model.t("caption", { label: model.label })}</caption>
            <thead>
              <tr>
                <th scope="col">{model.t("priceRange")}</th>
                <th scope="col">{model.t("volume", { unit: model.unit })}</th>
                <th scope="col">{model.t("share")}</th>
                <th scope="col">{model.t("level")}</th>
              </tr>
            </thead>
            <tbody>
              {model.rows.map((row) => (
                <tr key={row.id}>
                  <th scope="row">
                    {model.t("range", {
                      low: model.formatPrice(row.priceLow),
                      high: model.formatPrice(row.priceHigh),
                    })}
                  </th>
                  <td>{model.formatVolume(row.volume)}</td>
                  <td>{(row.share * 100).toFixed(1)}%</td>
                  <td>
                    {row.isPoc
                      ? model.t("poc")
                      : row.inValueArea
                        ? model.t("inside")
                        : model.valueArea
                          ? model.t("outside")
                          : "–"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </VolumeProfileContext.Provider>
  );
}

export type { VolumeProfileProps } from "./charts/volume-profile/context";
export { useVolumeProfile } from "./charts/volume-profile/context";
export { type VolumeProfileMessages, volumeProfileMessages } from "./charts/volume-profile/messages";
export type { VolumeProfileBin, VolumeProfileRow } from "./charts/volume-profile/model";
export type { VolumeProfilePlotProps } from "./charts/volume-profile/plot";
export { VolumeProfilePlot } from "./charts/volume-profile/plot";
export { VolumeProfileSummary } from "./charts/volume-profile/summary";
export type { VolumeProfileTooltipProps } from "./charts/volume-profile/tooltip";
export { VolumeProfileTooltip } from "./charts/volume-profile/tooltip";
`;export{e as default};