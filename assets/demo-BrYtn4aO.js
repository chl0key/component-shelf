var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/ai-prompt-input.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type { AIState } from "../smooth-ai-core/smooth-ai-core";
import AIPromptInput, {
  type AIPromptAttachment,
} from "./smooth-ai-prompt-input";
import { useState } from "react";

const SAMPLE_ATTACHMENTS: AIPromptAttachment[] = [
  { id: "1", name: "sales-velocity.csv", size: 24_600 },
  { id: "2", name: "onboarding-sop.pdf", size: 1_248_000 },
];

const STREAM_MS = 2600;

const Example = () => {
  const [state, setState] = useState<AIState>("idle");
  const [attachments, setAttachments] =
    useState<AIPromptAttachment[]>(SAMPLE_ATTACHMENTS);
  const [lastSent, setLastSent] = useState<string | null>(null);

  const handleSubmit = (value: string) => {
    setLastSent(value);
    setState("streaming");
    // Stand-in for a real request so the stop control is reachable.
    setTimeout(() => setState("done"), STREAM_MS);
  };

  return (
    <div className="mx-auto w-full max-w-xl px-4">
      <AIPromptInput
        attachments={attachments}
        maxLength={280}
        onAttach={() => setAttachments(SAMPLE_ATTACHMENTS)}
        onRemoveAttachment={(id) =>
          setAttachments((current) => current.filter((a) => a.id !== id))
        }
        onStop={() => setState("idle")}
        onSubmit={handleSubmit}
        state={state}
      />

      <p className="sr-only" role="status">
        {lastSent ? \`Sent: “\${lastSent}”\` : null}
      </p>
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