var e=`"use client";

// From beUI (https://beui.dev/charts/heat-calendar), MIT. Copyright (c) 2026 Saurabh Chauhan.
// Adapted for Chloe's component shelf: @/ imports point at files in this folder (cn stays at @/lib/utils); file renamed heat-calendar.tsx -> beui-heat-calendar.tsx.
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

// beui.dev/charts/heat-calendar

import { cn } from "@/lib/utils";
import { HeatCalendarContext, useHeatCalendarModel } from "./charts/heat-calendar/context";
import { HeatCalendarGrid } from "./charts/heat-calendar/grid";
import { HeatCalendarLegend } from "./charts/heat-calendar/legend";
import { HeatCalendarTooltip } from "./charts/heat-calendar/tooltip";
import type { HeatCalendarProps } from "./charts/heat-calendar/types";

/** Compose Grid, Tooltip and Legend, or omit children for the complete chart. */
export function HeatCalendar({ children, className, ...props }: HeatCalendarProps) {
  const model = useHeatCalendarModel(props);
  return (
    <HeatCalendarContext.Provider value={model}>
      <div className={cn("w-fit max-w-full", className)}>
        {children === undefined ? (
          <>
            <HeatCalendarGrid>
              <HeatCalendarTooltip />
            </HeatCalendarGrid>
            <HeatCalendarLegend />
          </>
        ) : (
          children
        )}
      </div>
    </HeatCalendarContext.Provider>
  );
}

export { useHeatCalendar } from "./charts/heat-calendar/context";
export { HeatCalendarGrid } from "./charts/heat-calendar/grid";
export { HeatCalendarLegend } from "./charts/heat-calendar/legend";
export { type HeatCalendarMessages, heatCalendarMessages } from "./charts/heat-calendar/messages";
export { HeatCalendarTooltip } from "./charts/heat-calendar/tooltip";
export type { HeatCalendarCell, HeatCalendarProps, HeatCalendarSelection } from "./charts/heat-calendar/types";
`;export{e as default};