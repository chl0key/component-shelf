var e=`"use client";

// From beUI (https://beui.dev/components/motion/date-range-picker), MIT. Copyright (c) 2026 Saurabh Chauhan.
// Adapted for Chloe's component shelf: @/ imports point at files in this folder (cn stays at @/lib/utils); file renamed date-range-picker.tsx -> beui-date-range-picker.tsx.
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

// beui.dev/components/motion/date-range-picker

import { useDateRangePickerContext } from "./motion/date-range-picker/context";

// Re-exports stay in the order the API table lists them.
export { DateRangePicker } from "./motion/date-range-picker/root";
export {
  DateRangePickerCalendar,
  type DateRangePickerCalendarProps,
} from "./motion/date-range-picker/calendar";
export {
  DateRangePickerSummary,
  type DateRangePickerSummaryProps,
} from "./motion/date-range-picker/summary";
export {
  DateRangePickerHeader,
  type DateRangePickerHeaderProps,
} from "./motion/date-range-picker/header";
export {
  DateRangePickerGrid,
  type DateRangePickerGridProps,
} from "./motion/date-range-picker/grid";
export {
  DateRangePickerSelection,
  type DateRangePickerSelectionProps,
} from "./motion/date-range-picker/selection";
export {
  DateRangePickerClear,
  type DateRangePickerClearProps,
} from "./motion/date-range-picker/clear";
export {
  DateRangePickerFooter,
  type DateRangePickerFooterProps,
} from "./motion/date-range-picker/footer";
export {
  DateRangePickerPresets,
  type DateRangePickerPresetsProps,
} from "./motion/date-range-picker/presets";
export {
  DateRangePickerPreset,
  type DateRangePickerPresetProps,
} from "./motion/date-range-picker/preset";
export {
  DateRangePickerTrigger,
  type DateRangePickerTriggerProps,
} from "./motion/date-range-picker/trigger";
export {
  DateRangePickerContent,
  type DateRangePickerContentProps,
} from "./motion/date-range-picker/content";
export {
  DateRangePickerDropdown,
  type DateRangePickerDropdownProps,
} from "./motion/date-range-picker/dropdown";
export {
  type DateRangePickerMessages,
  dateRangePickerMessages,
} from "./motion/date-range-picker/messages";
export type {
  DateRange,
  DateRangePickerProps,
  DateRangePreset,
} from "./motion/date-range-picker/types";

/** State shared by built-in parts and custom date range controls. */
export function useDateRangePicker() {
  const ctx = useDateRangePickerContext("useDateRangePicker");
  return {
    value: ctx.value,
    setValue: ctx.change,
    open: ctx.open,
    setOpen: ctx.setOpen,
    month: ctx.month,
    view: ctx.view,
    label: ctx.label,
    locale: ctx.locale,
    disabled: ctx.disabled,
    selectDate: ctx.select,
    clear: ctx.clear,
    goToMonth: ctx.goToMonth,
    previous: () => !ctx.previousDisabled && ctx.page(-1),
    next: () => !ctx.nextDisabled && ctx.page(1),
    previousDisabled: ctx.previousDisabled,
    nextDisabled: ctx.nextDisabled,
    chooseMonth: () => ctx.openChoices("months"),
    chooseYear: () => ctx.openChoices("years"),
  };
}
`;export{e as default};