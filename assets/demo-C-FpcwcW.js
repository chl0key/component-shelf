var e=`// From Cult UI (https://www.cult-ui.com/docs/components/base-select), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: written for the shelf (Cult UI has no demo for this item); it uses only the component's own exports.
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

import { useState } from "react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./cult-base-select"

// Shelf note: Cult UI ships this select without a demo, so this one was written for the shelf.
const FRUITS = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
]
const VEGETABLES = [
  { label: "Carrot", value: "carrot" },
  { label: "Leek", value: "leek" },
]
const ALL = [...FRUITS, ...VEGETABLES]

export default function BaseSelectDemo() {
  const [value, setValue] = useState<string | null>("blueberry")
  return (
    <div className="flex flex-col items-center gap-3">
      <Select
        items={ALL}
        value={value}
        onValueChange={(next) => setValue(next as string | null)}
      >
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Pick a food" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fruit</SelectLabel>
            {FRUITS.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Vegetables</SelectLabel>
            {VEGETABLES.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <p className="text-muted-foreground text-xs">
        Picked: {ALL.find((item) => item.value === value)?.label ?? "nothing yet"}
      </p>
    </div>
  )
}
`;export{e as default};