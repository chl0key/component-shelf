var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/book.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import Book from "./smooth-book";

const StripeDemo = () => (
  <div className="flex items-center justify-center p-8">
    <Book title="The art of smooth interfaces" />
  </div>
);

const SimpleDemo = () => (
  <div className="flex items-center justify-center p-8">
    <Book
      color="#7DC1C1"
      textColor="white"
      title="Design Engineering Handbook"
      variant="simple"
    />
  </div>
);

const CustomColorDemo = () => (
  <div className="flex items-center justify-center p-8">
    <Book color="#9D2127" title="Building for the modern web" />
  </div>
);

export const demoScenes = {
  "Custom Color": CustomColorDemo,
  Features: StripeDemo,
  Simple: SimpleDemo,
  Stripe: StripeDemo,
};

function BookDemo() {
  return <StripeDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <BookDemo />
    </div>
  );
}
`;export{e as default};