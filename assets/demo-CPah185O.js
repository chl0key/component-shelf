var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/checkbox-group.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import {
  CheckboxGroup,
  CheckboxGroupItem,
} from "./smooth-checkbox-group";
import { useState } from "react";

const FRUITS = ["fuji", "gala", "granny"];

const FeaturesDemo = () => {
  const [value, setValue] = useState<string[]>(["fuji"]);

  return (
    <div className="flex w-full max-w-xs items-center justify-center p-8">
      <CheckboxGroup
        allValues={FRUITS}
        aria-label="Apples"
        onValueChange={setValue}
        value={value}
      >
        <CheckboxGroupItem parent>All apples</CheckboxGroupItem>
        <CheckboxGroupItem value="fuji">Fuji</CheckboxGroupItem>
        <CheckboxGroupItem value="gala">Gala</CheckboxGroupItem>
        <CheckboxGroupItem value="granny">Granny Smith</CheckboxGroupItem>
      </CheckboxGroup>
    </div>
  );
};

const DisabledDemo = () => (
  <div className="flex w-full max-w-xs items-center justify-center p-8">
    <CheckboxGroup
      allValues={FRUITS}
      aria-label="Apples"
      defaultValue={["gala"]}
      disabled
    >
      <CheckboxGroupItem parent>All apples</CheckboxGroupItem>
      <CheckboxGroupItem value="fuji">Fuji</CheckboxGroupItem>
      <CheckboxGroupItem value="gala">Gala</CheckboxGroupItem>
      <CheckboxGroupItem value="granny">Granny Smith</CheckboxGroupItem>
    </CheckboxGroup>
  </div>
);

export const demoScenes = {
  Disabled: DisabledDemo,
  Features: FeaturesDemo,
};

function CheckboxGroupDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <CheckboxGroupDemo />
    </div>
  );
}
`;export{e as default};