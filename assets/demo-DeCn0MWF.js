var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/morph-toggle.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import MorphToggle from "./smooth-morph-toggle";
import { useState } from "react";

const SunIcon = () => (
  <svg
    aria-hidden="true"
    className="size-full"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" x2="12" y1="1" y2="3" />
    <line x1="12" x2="12" y1="21" y2="23" />
    <line x1="4.22" x2="5.64" y1="4.22" y2="5.64" />
    <line x1="18.36" x2="19.78" y1="18.36" y2="19.78" />
    <line x1="1" x2="3" y1="12" y2="12" />
    <line x1="21" x2="23" y1="12" y2="12" />
    <line x1="4.22" x2="5.64" y1="19.78" y2="18.36" />
    <line x1="18.36" x2="19.78" y1="5.64" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg
    aria-hidden="true"
    className="size-full"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const DefaultDemo = () => {
  const [checked, setChecked] = useState(false);

  return (
    <MorphToggle
      checked={checked}
      label="Toggle"
      onChange={setChecked}
      size="lg"
      variant="default"
    />
  );
};

const MorphDemo = () => {
  const [checked, setChecked] = useState(false);

  return (
    <MorphToggle
      checked={checked}
      label="Morph toggle"
      onChange={setChecked}
      size="lg"
      variant="morph"
    />
  );
};

const IconDemo = () => {
  const [checked, setChecked] = useState(false);

  return (
    <MorphToggle
      checked={checked}
      icons={{ off: <MoonIcon />, on: <SunIcon /> }}
      label="Theme toggle"
      onChange={setChecked}
      size="lg"
      variant="icon"
    />
  );
};

const SizesDemo = () => {
  const [checked, setChecked] = useState(true);

  return (
    <div className="flex items-center gap-6">
      <MorphToggle
        checked={checked}
        label="Small"
        onChange={setChecked}
        size="sm"
        variant="default"
      />
      <MorphToggle
        checked={checked}
        label="Medium"
        onChange={setChecked}
        size="md"
        variant="default"
      />
      <MorphToggle
        checked={checked}
        label="Large"
        onChange={setChecked}
        size="lg"
        variant="default"
      />
    </div>
  );
};

export const demoScenes = {
  Default: DefaultDemo,
  Features: DefaultDemo,
  Icon: IconDemo,
  Morph: MorphDemo,
  Sizes: SizesDemo,
  Variants: DefaultDemo,
};

function MorphToggleDemo() {
  return <DefaultDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <MorphToggleDemo />
    </div>
  );
}
`;export{e as default};