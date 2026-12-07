var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/progress.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import Progress from "./smooth-progress";
import { useEffect, useState } from "react";

const PROGRESS_TICK_MS = 900;
const PROGRESS_STEP = 12;

const FeaturesDemo = () => {
  const [value, setValue] = useState(24);

  useEffect(() => {
    const id = window.setInterval(() => {
      setValue((current) => (current >= 100 ? 8 : current + PROGRESS_STEP));
    }, PROGRESS_TICK_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex w-full max-w-sm flex-col gap-6 p-8">
      <Progress
        label="Uploading assets"
        showValue
        value={Math.min(value, 100)}
      />
      <Progress aria-label="Storage used" size="sm" value={62} />
    </div>
  );
};

const IndeterminateDemo = () => (
  <div className="flex w-full max-w-sm flex-col gap-6 p-8">
    <Progress label="Preparing export" value={null} />
    <Progress aria-label="Loading" size="lg" value={null} />
  </div>
);

export const demoScenes = {
  Features: FeaturesDemo,
  Indeterminate: IndeterminateDemo,
};

function ProgressDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <ProgressDemo />
    </div>
  );
}
`;export{e as default};