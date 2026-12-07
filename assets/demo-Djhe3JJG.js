var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/checkbox.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import Checkbox from "./smooth-checkbox";
import { useState } from "react";

const CheckedDemo = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div className="flex items-center justify-center p-8">
      <div className="flex items-center gap-3">
        <Checkbox checked={checked} id="terms" onCheckedChange={setChecked} />
        <label
          className="font-medium text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          htmlFor="terms"
        >
          Accept terms and conditions
        </label>
      </div>
    </div>
  );
};

const IndeterminateDemo = () => {
  const [checked, setChecked] = useState(false);
  const [indeterminate, setIndeterminate] = useState(true);

  return (
    <div className="flex items-center justify-center p-8">
      <div className="flex items-center gap-3">
        <Checkbox
          checked={checked}
          id="indeterminate"
          indeterminate={indeterminate}
          onCheckedChange={(next) => {
            setIndeterminate(false);
            setChecked(next);
          }}
        />
        <label
          className="font-medium text-sm leading-none"
          htmlFor="indeterminate"
        >
          Select all
        </label>
      </div>
    </div>
  );
};

const DisabledDemo = () => (
  <div className="flex items-center justify-center p-8">
    <div className="flex items-center gap-3">
      <Checkbox checked={false} disabled id="disabled" />
      <label
        className="font-medium text-sm leading-none opacity-50"
        htmlFor="disabled"
      >
        Notifications
      </label>
    </div>
  </div>
);

export const demoScenes = {
  Disabled: DisabledDemo,
  Features: CheckedDemo,
  Indeterminate: IndeterminateDemo,
};

function CheckboxDemo() {
  return <CheckedDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <CheckboxDemo />
    </div>
  );
}
`;export{e as default};