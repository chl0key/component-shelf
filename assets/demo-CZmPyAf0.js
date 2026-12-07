var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/smooth-button.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import SmoothButton from "./smooth-button";
import { ArrowRight, Check, Heart, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

const VARIANTS = ["solid", "soft", "outline", "ghost"] as const;
const COLORS = [
  "accent",
  "neutral",
  "destructive",
  "blue",
  "amber",
  "green",
] as const;

const FeaturesDemo = () => (
  <div className="flex flex-wrap items-center justify-center gap-2 p-4">
    <SmoothButton variant="candy">Get Started</SmoothButton>
    <SmoothButton variant="solid">Solid</SmoothButton>
    <SmoothButton variant="outline">Outline</SmoothButton>
    <SmoothButton variant="ghost">Ghost</SmoothButton>
  </div>
);

const VariantsDemo = () => (
  <div className="flex w-full flex-col gap-3 p-4">
    {VARIANTS.map((variant) => (
      <div className="flex flex-wrap items-center gap-2" key={variant}>
        {COLORS.map((color) => (
          <SmoothButton color={color} key={color} variant={variant}>
            {color}
          </SmoothButton>
        ))}
      </div>
    ))}
    <div className="flex flex-wrap items-center gap-2">
      <SmoothButton variant="candy">Candy</SmoothButton>
      <SmoothButton color="blue" variant="candy">
        Candy blue
      </SmoothButton>
      <SmoothButton color="green" variant="candy">
        Candy green
      </SmoothButton>
      <SmoothButton variant="link">Link</SmoothButton>
    </div>
  </div>
);

const SizesDemo = () => (
  <div className="flex flex-wrap items-center justify-center gap-2 p-4">
    <SmoothButton size="xs" variant="solid">
      xs
    </SmoothButton>
    <SmoothButton size="sm" variant="solid">
      sm
    </SmoothButton>
    <SmoothButton size="default" variant="solid">
      default
    </SmoothButton>
    <SmoothButton size="lg" variant="solid">
      lg
    </SmoothButton>
    <SmoothButton size="icon" variant="solid">
      <Heart />
    </SmoothButton>
    <SmoothButton shape="pill" size="icon" variant="soft">
      <Plus />
    </SmoothButton>
  </div>
);

const UsageDemo = () => {
  const [loading, setLoading] = useState(false);

  const runLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1600);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 p-4">
      <SmoothButton loading={loading} onClick={runLoading} variant="candy">
        {loading ? "Saving" : "Click to load"}
      </SmoothButton>
      <SmoothButton disabled variant="solid">
        Disabled
      </SmoothButton>
      <SmoothButton color="green" prefix={<Check />} variant="soft">
        Saved
      </SmoothButton>
      <SmoothButton suffix={<ArrowRight />} variant="outline">
        Next
      </SmoothButton>
      <SmoothButton color="destructive" prefix={<Trash2 />} variant="ghost">
        Delete
      </SmoothButton>
      <SmoothButton shape="pill" variant="solid">
        Pill
      </SmoothButton>
    </div>
  );
};

export const demoScenes = {
  Features: FeaturesDemo,
  Sizes: SizesDemo,
  Usage: UsageDemo,
  Variants: VariantsDemo,
};

function SmoothButtonDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <SmoothButtonDemo />
    </div>
  );
}
`;export{e as default};