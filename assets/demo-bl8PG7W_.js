var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/toggle-group.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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
  ToggleGroupItem,
  ToggleGroupRoot,
} from "./smooth-toggle-group";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";
import { useState } from "react";

const FeaturesDemo = () => {
  const [value, setValue] = useState<string[]>(["center"]);

  return (
    <div className="flex items-center justify-center p-8">
      <ToggleGroupRoot
        aria-label="Text alignment"
        onValueChange={setValue}
        value={value}
      >
        <ToggleGroupItem aria-label="Align left" value="left">
          <AlignLeft className="size-4" />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Align center" value="center">
          <AlignCenter className="size-4" />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Align right" value="right">
          <AlignRight className="size-4" />
        </ToggleGroupItem>
      </ToggleGroupRoot>
    </div>
  );
};

const MultipleDemo = () => (
  <div className="flex items-center justify-center p-8">
    <ToggleGroupRoot aria-label="Text style" defaultValue={["bold"]} multiple>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
    </ToggleGroupRoot>
  </div>
);

const DisabledDemo = () => (
  <div className="flex flex-col items-center justify-center gap-4 p-8">
    <ToggleGroupRoot
      aria-label="Whole group disabled"
      defaultValue={["center"]}
      disabled
    >
      <ToggleGroupItem aria-label="Align left" value="left">
        <AlignLeft className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Align center" value="center">
        <AlignCenter className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Align right" value="right">
        <AlignRight className="size-4" />
      </ToggleGroupItem>
    </ToggleGroupRoot>
    <ToggleGroupRoot aria-label="One item disabled" defaultValue={["left"]}>
      <ToggleGroupItem aria-label="Align left" value="left">
        <AlignLeft className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Align center" disabled value="center">
        <AlignCenter className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Align right" value="right">
        <AlignRight className="size-4" />
      </ToggleGroupItem>
    </ToggleGroupRoot>
  </div>
);

export const demoScenes = {
  Disabled: DisabledDemo,
  Features: FeaturesDemo,
  Multiple: MultipleDemo,
};

function ToggleGroupDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <ToggleGroupDemo />
    </div>
  );
}
`;export{e as default};