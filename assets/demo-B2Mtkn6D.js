var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/progressive-blur.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import ProgressiveBlur from "./smooth-progressive-blur";

const RELEASES = [
  "New workspace invitations",
  "Export progress",
  "Improved image previews",
  "Revision history",
  "Review notifications",
  "Command palette shortcuts",
  "Keyboard navigation updates",
  "Theme preferences",
  "Activity filters",
  "Search improvements",
];

function ProgressiveBlurDemo() {
  return (
    <div className="relative mx-auto h-52 w-full max-w-72 overflow-hidden">
      <section
        aria-label="Release updates"
        className="smooth-focus-ring h-full overflow-y-auto rounded-md px-3 outline-none"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users need to focus the scroll region.
        tabIndex={0}
      >
        <ul className="divide-y divide-border pb-14 text-sm">
          {RELEASES.map((item) => (
            <li className="py-3 text-foreground" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </section>
      <ProgressiveBlur blur={20} direction="bottom" layers={6} />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <ProgressiveBlurDemo />
    </div>
  );
}
`;export{e as default};