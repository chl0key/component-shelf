var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/ai-tool-call.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import AIToolCall, {
  type AIToolCallStatus,
} from "./smooth-ai-tool-call";
import { useEffect, useState } from "react";

const SEQUENCE: AIToolCallStatus[] = ["pending", "running", "success", "error"];
const STEP_MS = 2000;

const Example = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setIndex((current) => (current + 1) % SEQUENCE.length),
      STEP_MS
    );
    return () => clearInterval(interval);
  }, []);

  const status = SEQUENCE[index] ?? "pending";

  return (
    <div className="mx-auto w-full max-w-lg px-4">
      {/* One ring evolving through the whole lifecycle — it never unmounts, so
          the eye follows a single object rather than icons swapping. */}
      <AIToolCall
        args={
          <code>{'{ "query": "React animation patterns", "limit": 3 }'}</code>
        }
        defaultOpen
        name="search_web"
        result={
          <ul className="list-none space-y-1">
            <li>React — animation state and transitions</li>
            <li>Motion — layout animations</li>
            <li>MDN — reduced motion preferences</li>
          </ul>
        }
        status={status}
        summary="3 sources"
      />

      <div className="flex flex-col gap-2">
        {/* Without args or result it collapses to a plain status row. */}
        <AIToolCall name="read_file" status="success" summary="1.2s" />
        <AIToolCall name="run_tests" status="error" summary="2 failed" />
        <AIToolCall name="deploy" status="pending" summary="queued" />
      </div>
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