var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/ai-diff.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import AIDiff, { type AIDiffLine } from "./smooth-ai-diff";
import { useState } from "react";

const LINES: AIDiffLine[] = [
  { content: "export function getToken() {", kind: "context", number: 12 },
  { content: "  return localStorage.token;", kind: "removed", number: 13 },
  { content: '  const t = cookies.get("session");', kind: "added", number: 13 },
  {
    content: '  if (!t) throw new Error("no session");',
    kind: "added",
    number: 14,
  },
  { content: "  return t;", kind: "added", number: 15 },
  { content: "}", kind: "context", number: 16 },
];

const Example = () => {
  const [runId, setRunId] = useState(0);

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-4 p-8">
      <AIDiff
        key={runId}
        lines={LINES}
        onAccept={() => {
          // Demo only.
        }}
        onReject={() => {
          // Demo only.
        }}
        title="src/auth.ts"
      />

      <button
        className="w-fit rounded-full border border-border px-3 py-1.5 text-muted-foreground text-xs transition-colors hover:text-foreground"
        onClick={() => setRunId((current) => current + 1)}
        type="button"
      >
        Propose again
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