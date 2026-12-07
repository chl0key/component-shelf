var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/select.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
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

import Select from "./smooth-select";
import { useState } from "react";

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Cherry", value: "cherry" },
  { label: "Grape", value: "grape" },
  { label: "Mango", value: "mango" },
  { label: "Orange", value: "orange" },
  { label: "Peach", value: "peach" },
  { label: "Strawberry", value: "strawberry" },
];

const groupedOptions = [
  {
    label: "Fruits",
    options: [
      { label: "Apple", value: "apple" },
      { label: "Banana", value: "banana" },
      { label: "Cherry", value: "cherry" },
    ],
  },
  {
    label: "Vegetables",
    options: [
      { label: "Carrot", value: "carrot" },
      { label: "Broccoli", value: "broccoli" },
      { label: "Spinach", value: "spinach" },
    ],
  },
];

const BasicDemo = () => {
  const [value, setValue] = useState<string>("");

  return (
    <div className="flex w-full max-w-sm items-center justify-center p-8">
      <Select
        aria-label="Fruit"
        onValueChange={setValue}
        options={fruits}
        placeholder="Choose a fruit"
        value={value}
      />
    </div>
  );
};

const GroupedDemo = () => (
  <div className="flex w-full max-w-sm items-center justify-center p-8">
    <Select
      aria-label="Food"
      groups={groupedOptions}
      placeholder="Choose food"
    />
  </div>
);

const DisabledDemo = () => (
  <div className="flex w-full max-w-sm items-center justify-center p-8">
    <Select
      aria-label="Unavailable"
      disabled
      options={fruits}
      placeholder="Not available"
    />
  </div>
);

export const demoScenes = {
  Basic: BasicDemo,
  Disabled: DisabledDemo,
  Features: BasicDemo,
  Grouped: GroupedDemo,
};

function SelectDemo() {
  return <BasicDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <SelectDemo />
    </div>
  );
}
`;export{e as default};