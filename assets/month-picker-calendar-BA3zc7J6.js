var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/calender/month-picker-calendar.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import {
  forwardRef,
  useMemo,
  useState,
  type ComponentPropsWithoutRef,
} from "react";

import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"] as const;

function buildMonthCells(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<number | null> = [];

  for (let index = 0; index < firstDay; index += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(day);
  }
  return cells;
}

function isSameDay(a: Date, year: number, month: number, day: number) {
  return (
    a.getFullYear() === year && a.getMonth() === month && a.getDate() === day
  );
}

export type MonthPickerCalendarProps = Readonly<
  {
    defaultYear?: number;
    defaultMonth?: number;
    defaultSelectedDay?: number;
    onSelect?: (date: Date) => void;
  } & ComponentPropsWithoutRef<"div">
>;

// Month picker — navigate months and tap a day to select it.
export const MonthPickerCalendar = forwardRef<
  HTMLDivElement,
  MonthPickerCalendarProps
>(
  (
    {
      className,
      defaultYear,
      defaultMonth,
      defaultSelectedDay,
      onSelect,
      ...props
    },
    ref,
  ) => {
    const today = useMemo(() => new Date(), []);
    const [viewYear, setViewYear] = useState(
      defaultYear ?? today.getFullYear(),
    );
    const [viewMonth, setViewMonth] = useState(
      defaultMonth ?? today.getMonth(),
    );
    const [selectedDay, setSelectedDay] = useState(
      defaultSelectedDay ?? today.getDate(),
    );
    const [slideDirection, setSlideDirection] = useState(0);

    const cells = useMemo(
      () => buildMonthCells(viewYear, viewMonth),
      [viewYear, viewMonth],
    );

    const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString(
      "en-US",
      { month: "long", year: "numeric" },
    );

    const shiftMonth = (delta: number) => {
      setSlideDirection(delta);
      const next = new Date(viewYear, viewMonth + delta, 1);
      setViewYear(next.getFullYear());
      setViewMonth(next.getMonth());
      const lastDay = new Date(
        next.getFullYear(),
        next.getMonth() + 1,
        0,
      ).getDate();
      setSelectedDay((day) => Math.min(day, lastDay));
    };

    const selectDay = (day: number) => {
      setSelectedDay(day);
      onSelect?.(new Date(viewYear, viewMonth, day));
    };

    return (
      <div
        ref={ref}
        data-slot="month-picker-calendar"
        className={cn(
          "w-72 overflow-hidden rounded-2xl border border-border bg-background p-4 font-sans shadow-lg shadow-black/5 select-none",
          className,
        )}
        {...props}
      >
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => shiftMonth(-1)}
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-all duration-200 ease-out hover:bg-muted active:scale-95"
          >
            <ChevronLeft size={16} strokeWidth={2} />
          </button>

          <p
            key={monthLabel}
            className="text-sm font-semibold text-foreground opacity-100 transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] starting:translate-y-0.5 starting:opacity-0"
          >
            {monthLabel}
          </p>

          <button
            type="button"
            aria-label="Next month"
            onClick={() => shiftMonth(1)}
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-all duration-200 ease-out hover:bg-muted active:scale-95"
          >
            <ChevronRight size={16} strokeWidth={2} />
          </button>
        </div>

        <div className="mb-2 grid grid-cols-7 text-center text-[10px] font-medium text-muted-foreground">
          {WEEKDAYS.map((label, index) => (
            <span key={\`\${label}-\${index}\`}>{label}</span>
          ))}
        </div>

        <div
          key={\`\${viewYear}-\${viewMonth}\`}
          className={cn(
            "grid grid-cols-7 gap-y-1 opacity-100 transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] starting:opacity-0",
            slideDirection >= 0
              ? "starting:translate-x-2"
              : "starting:-translate-x-2",
          )}
        >
          {cells.map((day, index) => {
            if (day === null) {
              return <span key={\`empty-\${index}\`} className="h-9" />;
            }

            const isToday = isSameDay(today, viewYear, viewMonth, day);
            const isSelected = day === selectedDay;

            return (
              <button
                key={day}
                type="button"
                onClick={() => selectDay(day)}
                className={cn(
                  "mx-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-sm tabular-nums transition-all duration-200 ease-out active:scale-95",
                  isSelected
                    ? "scale-100 bg-neutral-900 font-semibold text-white"
                    : "text-foreground hover:bg-muted",
                  isToday && !isSelected && "ring-1 ring-neutral-900/30",
                )}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    );
  },
);

MonthPickerCalendar.displayName = "MonthPickerCalendar";
`;export{e as default};