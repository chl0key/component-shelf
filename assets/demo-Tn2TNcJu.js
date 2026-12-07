var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/breadcrumb.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import Breadcrumb from "./smooth-breadcrumb";

const items = [
  { href: "#", label: "Home" },
  { href: "#", label: "Docs" },
  { href: "#", label: "Components" },
  { label: "Breadcrumb" },
];

function BreadcrumbDemo() {
  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb items={items} />

      <Breadcrumb
        items={[
          { href: "#", label: "Dashboard" },
          { href: "#", label: "Settings" },
          { label: "Profile" },
        ]}
      />

      <Breadcrumb
        items={[
          { href: "#", label: "Products" },
          { href: "#", label: "Electronics" },
          { href: "#", label: "Phones" },
          { label: "iPhone 16 Pro" },
        ]}
        separator={<span className="text-muted-foreground">/</span>}
      />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <BreadcrumbDemo />
    </div>
  );
}
`;export{e as default};