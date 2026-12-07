var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/ai-reasoning.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import AIReasoning from "./smooth-ai-reasoning";
import { useEffect, useState } from "react";

const THINK_MS = 2800;

const Example = () => {
  const [isStreaming, setIsStreaming] = useState(true);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    setIsStreaming(true);
    const timeout = setTimeout(() => setIsStreaming(false), THINK_MS);
    return () => clearTimeout(timeout);
  }, [runId]);

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-6 p-8">
      {/* Watch it shimmer while working, then settle, report the duration and
          collapse itself. */}
      <AIReasoning isStreaming={isStreaming} key={runId}>
        <p>
          The request compares two summers, so the first step is pulling sales
          for both windows rather than a single range.
        </p>
        <p className="mt-2">
          Weekend and weekday velocity move differently for novelty flavours, so
          they need splitting before anything is ranked.
        </p>
      </AIReasoning>

      <AIReasoning collapseWhenDone={false} defaultOpen duration={4.2}>
        A settled trace that stays open, for when the reasoning is the content
        rather than scaffolding.
      </AIReasoning>

      <button
        className="w-fit rounded-full border border-border px-3 py-1.5 text-muted-foreground text-xs transition-colors hover:text-foreground"
        onClick={() => setRunId((current) => current + 1)}
        type="button"
      >
        Think again
      </button>
    </div>
  );
};

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <Example />
    </div>
  );
}
`;export{e as default};