var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/ai-artifact.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import AIArtifact from "./smooth-ai-artifact";

const CODE = \`export const clamp = (n: number, min: number, max: number) =>
  Math.min(Math.max(n, min), max);

export const sum = (a: number, b: number) => a + b;\`;

const Example = () => (
  <div className="mx-auto w-full max-w-lg p-8">
    {/* Switch panes — preview always sits to the left of code, so the swap has a
        direction you can learn. */}
    <AIArtifact
      code={CODE}
      copyText={CODE}
      preview={
        <div className="flex flex-col gap-2 text-sm">
          <p className="text-foreground">
            <code className="font-mono text-xs">clamp(12, 0, 10)</code> → 10
          </p>
          <p className="text-foreground">
            <code className="font-mono text-xs">sum(2, 3)</code> → 5
          </p>
        </div>
      }
      title="utils.ts"
    />
  </div>
);

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <Example />
    </div>
  );
}
`;export{e as default};