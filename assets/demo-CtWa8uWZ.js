var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/expandable-navbar.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and focus-ring, overlay-surface and state-transition became smooth-* classes.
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

import type { ExpandableNavbarItem } from "./smooth-expandable-navbar";
import ExpandableNavbar from "./smooth-expandable-navbar";
import { ArrowRight, Layers, Palette, Sparkles } from "lucide-react";

const PRODUCT_LINKS = [
  { description: "Buttons, inputs, and form controls", label: "Components" },
  { description: "Ready-made page sections", label: "Blocks" },
  { description: "Reusable animation hooks", label: "Hooks" },
];

const RESOURCE_LINKS = [
  { description: "Guides and API references", label: "Documentation" },
  { description: "Live component playground", label: "Showcase" },
  { description: "Release notes and updates", label: "Changelog" },
];

const NAV_ITEMS: ExpandableNavbarItem[] = [
  {
    id: "product",
    label: "Product",
    panel: (
      <div className="grid grid-cols-3 gap-3">
        {PRODUCT_LINKS.map((link) => (
          <div className="flex flex-col gap-1" key={link.label}>
            <span className="flex items-center gap-1.5 font-medium text-foreground text-sm">
              <Layers aria-hidden="true" className="size-4 text-[var(--color-brand,oklch(0.72_0.2_352.53))]" />
              {link.label}
            </span>
            <span className="text-muted-foreground text-xs">
              {link.description}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "resources",
    label: "Resources",
    panel: (
      <div className="grid grid-cols-3 gap-3">
        {RESOURCE_LINKS.map((link) => (
          <div className="flex flex-col gap-1" key={link.label}>
            <span className="flex items-center gap-1.5 font-medium text-foreground text-sm">
              <Sparkles aria-hidden="true" className="size-4 text-[var(--color-brand,oklch(0.72_0.2_352.53))]" />
              {link.label}
            </span>
            <span className="text-muted-foreground text-xs">
              {link.description}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "pricing",
    label: "Pricing",
    panel: (
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-1.5 font-medium text-foreground text-sm">
            <Palette aria-hidden="true" className="size-4 text-[var(--color-brand,oklch(0.72_0.2_352.53))]" />
            Simple, transparent pricing
          </span>
          <span className="text-muted-foreground text-xs">
            Free for personal projects. Upgrade any time.
          </span>
        </div>
        <span className="flex items-center gap-1 font-medium text-[var(--color-brand,oklch(0.72_0.2_352.53))] text-sm">
          View plans
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </span>
      </div>
    ),
  },
];

function ExpandableNavbarDemo() {
  return (
    <div className="flex w-full justify-center px-4 py-16">
      <ExpandableNavbar items={NAV_ITEMS} width={480} />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <ExpandableNavbarDemo />
    </div>
  );
}
`;export{e as default};