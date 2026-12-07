var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/input.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import Field, {
  FieldDescription,
  FieldError,
  FieldLabel,
} from "../smooth-field/smooth-field";
import Input from "./smooth-input";

const FeaturesDemo = () => (
  <div className="flex w-full max-w-sm flex-col gap-4 p-8">
    <Input aria-label="Search" placeholder="Search components…" type="search" />
    <Input aria-label="Disabled" disabled placeholder="Disabled" />
    <Input aria-invalid aria-label="Invalid" defaultValue="not-an-email" />
  </div>
);

const InFieldDemo = () => (
  <div className="flex w-full max-w-sm flex-col gap-6 p-8">
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input placeholder="you@example.com" type="email" />
      <FieldDescription>We will never share your email.</FieldDescription>
    </Field>
    <Field invalid name="username">
      <FieldLabel>Username</FieldLabel>
      <Input defaultValue="ab" required />
      <FieldError match>Username must be at least 3 characters.</FieldError>
    </Field>
  </div>
);

export const demoScenes = {
  Features: FeaturesDemo,
  "In Field": InFieldDemo,
};

function InputDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <InputDemo />
    </div>
  );
}
`;export{e as default};