var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/badge.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import Badge, { StatusDot } from "./smooth-badge";

const FeaturesDemo = () => (
  <div className="flex flex-wrap items-center gap-2 p-8">
    <Badge>Default</Badge>
    <Badge variant="secondary">Secondary</Badge>
    <Badge variant="outline">Outline</Badge>
    <Badge variant="success">Active</Badge>
    <Badge variant="warning">Pending</Badge>
    <Badge variant="destructive">Failed</Badge>
  </div>
);

const SizesDemo = () => (
  <div className="flex flex-wrap items-center gap-3 p-8">
    <Badge size="sm">Small</Badge>
    <Badge>Medium</Badge>
    <Badge size="sm" variant="outline">
      v2.1
    </Badge>
  </div>
);

const StatusDemo = () => (
  <div className="flex items-center gap-4 p-8">
    <div className="flex items-center gap-2 text-sm">
      <StatusDot pulse status="online" />
      Online
    </div>
    <div className="flex items-center gap-2 text-sm">
      <StatusDot status="away" />
      Away
    </div>
    <div className="flex items-center gap-2 text-sm">
      <StatusDot status="busy" />
      Busy
    </div>
    <div className="flex items-center gap-2 text-sm">
      <StatusDot status="offline" />
      Offline
    </div>
  </div>
);

export const demoScenes = {
  Features: FeaturesDemo,
  Sizes: SizesDemo,
  Status: StatusDemo,
};

function BadgeDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <BadgeDemo />
    </div>
  );
}
`;export{e as default};