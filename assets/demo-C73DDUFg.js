var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/collapsible.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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
  CollapsiblePanel,
  CollapsibleRoot,
  CollapsibleTrigger,
} from "./smooth-collapsible";

const FeaturesDemo = () => (
  <div className="flex w-full items-center justify-center p-8">
    <CollapsibleRoot className="w-full max-w-sm">
      <CollapsibleTrigger>Recovery keys</CollapsibleTrigger>
      <CollapsiblePanel>
        <p className="font-mono text-xs">alien-bean-pasta</p>
        <p className="font-mono text-xs">wild-irish-burrito</p>
        <p className="font-mono text-xs">horse-battery-staple</p>
      </CollapsiblePanel>
    </CollapsibleRoot>
  </div>
);

const DefaultOpenDemo = () => (
  <div className="flex w-full items-center justify-center p-8">
    <CollapsibleRoot className="w-full max-w-sm" defaultOpen>
      <CollapsibleTrigger>API keys</CollapsibleTrigger>
      <CollapsiblePanel>
        <p className="font-mono text-xs">sk_live_••••••••4f2a</p>
        <p className="font-mono text-xs">sk_test_••••••••9c1e</p>
      </CollapsiblePanel>
    </CollapsibleRoot>
  </div>
);

const DisabledDemo = () => (
  <div className="flex w-full items-center justify-center p-8">
    <CollapsibleRoot className="w-full max-w-sm" disabled>
      <CollapsibleTrigger>Billing details</CollapsibleTrigger>
      <CollapsiblePanel>Hidden until enabled.</CollapsiblePanel>
    </CollapsibleRoot>
  </div>
);

export const demoScenes = {
  "Default open": DefaultOpenDemo,
  Disabled: DisabledDemo,
  Features: FeaturesDemo,
};

function CollapsibleDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <CollapsibleDemo />
    </div>
  );
}
`;export{e as default};