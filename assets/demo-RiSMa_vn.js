var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/ai-approval.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import AIApproval from "./smooth-ai-approval";
import { useState } from "react";

const Example = () => {
  const [runId, setRunId] = useState(0);

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4 p-8">
      <AIApproval
        key={runId}
        onDecide={() => {
          // Demo only.
        }}
        options={[
          { detail: "core line", id: "three", label: "Three flavours" },
          { detail: "full case", id: "five", label: "Five flavours" },
          { id: "one", label: "Just one hero" },
        ]}
        question="How many flavours should we launch?"
      >
        Cold-chain capacity covers five, but marketing has budget for three.
      </AIApproval>

      <AIApproval
        key={\`destructive-\${runId}\`}
        options={[
          { id: "keep", label: "Keep the draft" },
          { destructive: true, id: "delete", label: "Delete all 412 rows" },
        ]}
        question="Clear the staging table before the import?"
      />

      <button
        className="w-fit rounded-full border border-border px-3 py-1.5 text-muted-foreground text-xs transition-colors hover:text-foreground"
        onClick={() => setRunId((current) => current + 1)}
        type="button"
      >
        Ask again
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