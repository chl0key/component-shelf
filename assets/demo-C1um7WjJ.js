var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/accordion.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionRoot,
  AccordionTrigger,
} from "./smooth-accordion";

const FeaturesDemo = () => (
  <div className="flex w-full items-center justify-center p-8">
    <AccordionRoot className="w-full max-w-md" defaultValue={["shipping"]}>
      <AccordionItem value="shipping">
        <AccordionHeader>
          <AccordionTrigger>Shipping</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Free worldwide shipping on orders over $100. Delivery in 3–5 days.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionHeader>
          <AccordionTrigger>Returns</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          30-day returns. Items must be unused and in original packaging.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="warranty">
        <AccordionHeader>
          <AccordionTrigger>Warranty</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Two-year limited warranty covering manufacturing defects.
        </AccordionPanel>
      </AccordionItem>
    </AccordionRoot>
  </div>
);

const MultipleDemo = () => (
  <div className="flex w-full items-center justify-center p-8">
    <AccordionRoot
      className="w-full max-w-md"
      defaultValue={["plan", "billing"]}
      multiple
    >
      <AccordionItem value="plan">
        <AccordionHeader>
          <AccordionTrigger>Plan</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Pro · 5 seats · billed yearly</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="billing">
        <AccordionHeader>
          <AccordionTrigger>Billing</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Next invoice on Apr 12 · Visa ···· 4242</AccordionPanel>
      </AccordionItem>
    </AccordionRoot>
  </div>
);

const DisabledDemo = () => (
  <div className="flex w-full items-center justify-center p-8">
    <AccordionRoot className="w-full max-w-md" defaultValue={["general"]}>
      <AccordionItem value="general">
        <AccordionHeader>
          <AccordionTrigger>General</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Workspace name, timezone, and locale.</AccordionPanel>
      </AccordionItem>
      <AccordionItem disabled value="danger">
        <AccordionHeader>
          <AccordionTrigger>Danger zone</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Delete workspace permanently.</AccordionPanel>
      </AccordionItem>
    </AccordionRoot>
  </div>
);

export const demoScenes = {
  Disabled: DisabledDemo,
  Features: FeaturesDemo,
  Multiple: MultipleDemo,
};

function AccordionDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <AccordionDemo />
    </div>
  );
}
`;export{e as default};