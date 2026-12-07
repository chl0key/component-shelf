var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/glow-hover-card.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type { GlowHoverItem } from "./smooth-glow-hover-card";
import GlowHover from "./smooth-glow-hover-card";

function GlowHoverCardDemo() {
  const items: GlowHoverItem[] = [
    {
      // No theme - will use brand color
      element: (
        <div className="grid min-w-[200px] max-w-[280px] flex-1 grid-rows-[auto_auto_1fr] items-start gap-4 rounded-2xl border border-foreground/20 bg-background p-5 text-foreground">
          <div>
            <h2 className="mb-2 font-semibold text-sm">Design System</h2>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Build beautiful interfaces with our comprehensive design system
            </p>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed">
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0">✓</span>
              <span>Component library</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0">✓</span>
              <span>Color palette</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0">✓</span>
              <span>Typography scale</span>
            </li>
          </ul>
          <div className="mt-4 self-end">
            <div className="rounded-lg bg-[var(--color-brand,oklch(0.72_0.2_352.53))] px-4 py-2 text-center font-semibold text-sm text-white">
              Explore
            </div>
          </div>
        </div>
      ),
      id: "design",
    },
    {
      // No theme - will use brand color
      element: (
        <div className="grid min-w-[200px] max-w-[280px] flex-1 grid-rows-[auto_auto_1fr] items-start gap-4 rounded-2xl border border-foreground/20 bg-background p-5 text-foreground">
          <div>
            <h2 className="mb-2 font-semibold text-sm">Components</h2>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Pre-built components ready to use in your next project
            </p>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed">
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0">✓</span>
              <span>40+ components</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0">✓</span>
              <span>Fully customizable</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0">✓</span>
              <span>TypeScript support</span>
            </li>
          </ul>
          <div className="mt-4 self-end">
            <div className="rounded-lg bg-[var(--color-brand,oklch(0.72_0.2_352.53))] px-4 py-2 text-center font-semibold text-sm text-white">
              View All
            </div>
          </div>
        </div>
      ),
      id: "components",
    },
    {
      // No theme - will use brand color
      element: (
        <div className="grid min-w-[200px] max-w-[280px] flex-1 grid-rows-[auto_auto_1fr] items-start gap-4 rounded-2xl border border-foreground/20 bg-background p-5 text-foreground">
          <div>
            <h2 className="mb-2 font-semibold text-sm">Animations</h2>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Smooth, performant animations powered by Framer Motion
            </p>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed">
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0">✓</span>
              <span>GPU accelerated</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0">✓</span>
              <span>Accessible</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0">✓</span>
              <span>Spring physics</span>
            </li>
          </ul>
          <div className="mt-4 self-end">
            <div className="rounded-lg bg-[var(--color-brand,oklch(0.72_0.2_352.53))] px-4 py-2 text-center font-semibold text-sm text-white">
              Learn More
            </div>
          </div>
        </div>
      ),
      id: "animations",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      <GlowHover
        className="flex flex-wrap gap-6 md:gap-8 lg:gap-10"
        items={items}
      />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <GlowHoverCardDemo />
    </div>
  );
}
`;export{e as default};