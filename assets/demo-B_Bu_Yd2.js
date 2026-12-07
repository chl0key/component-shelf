var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/scroll-area.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import ScrollArea from "./smooth-scroll-area";

const TAGS = [
  "React",
  "Motion",
  "Tailwind",
  "TypeScript",
  "Next.js",
  "Base UI",
  "Radix",
  "Vite",
  "Vitest",
  "Biome",
  "Fumadocs",
  "Turborepo",
];

const FeaturesDemo = () => (
  <div className="flex items-center justify-center p-8">
    <ScrollArea
      className="h-48 w-56 rounded-xl border border-border bg-background/40"
      horizontal={false}
      scrollFade
    >
      <div className="space-y-2 p-4">
        {TAGS.map((tag) => (
          <div
            className="rounded-lg bg-foreground/5 px-3 py-2 font-medium text-sm"
            key={tag}
          >
            {tag}
          </div>
        ))}
      </div>
    </ScrollArea>
  </div>
);

const HorizontalDemo = () => (
  <div className="flex w-full items-center justify-center p-8">
    <ScrollArea
      className="w-full max-w-md whitespace-nowrap rounded-xl border border-border"
      scrollFade="x"
      vertical={false}
    >
      <div className="flex w-max gap-3 p-4">
        {TAGS.map((tag) => (
          <div
            className="flex h-24 w-32 shrink-0 items-center justify-center rounded-lg bg-foreground/5 font-medium text-sm"
            key={tag}
          >
            {tag}
          </div>
        ))}
      </div>
    </ScrollArea>
  </div>
);

export const demoScenes = {
  Features: FeaturesDemo,
  Horizontal: HorizontalDemo,
};

function ScrollAreaDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <ScrollAreaDemo />
    </div>
  );
}
`;export{e as default};