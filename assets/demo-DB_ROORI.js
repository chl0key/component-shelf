var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/ai-branch.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import {
  AIBranch,
  AIBranchMessages,
  AIBranchNext,
  AIBranchPage,
  AIBranchPrevious,
  AIBranchSelector,
} from "./smooth-ai-branch";
import AIMessage from "../smooth-ai-message/smooth-ai-message";
import SiriOrb from "../smooth-siri-orb/smooth-siri-orb";

/**
 * The branches hold real \`AIMessage\`s rather than hand-rolled bubbles, so the
 * two components share one design by construction instead of by copy-paste.
 */
const Example = () => (
  <AIBranch defaultBranch={0}>
    <AIBranchMessages>
      <div className="space-y-4">
        <AIMessage from="user">
          How do I implement authentication in Next.js?
        </AIMessage>

        <AIMessage
          avatar={<SiriOrb size="26px" state="done" />}
          copyText="Here are several approaches for implementing authentication in Next.js…"
          from="assistant"
        >
          Here are several approaches for implementing authentication in
          Next.js…
        </AIMessage>

        <AIBranchSelector from="assistant">
          <AIBranchPrevious />
          <AIBranchPage />
          <AIBranchNext />
        </AIBranchSelector>
      </div>

      <div className="space-y-4">
        <AIMessage from="user">
          What about using NextAuth.js specifically?
        </AIMessage>

        <AIMessage
          avatar={<SiriOrb size="26px" state="done" />}
          copyText="NextAuth.js is an excellent choice. Here's how to set it up…"
          from="assistant"
        >
          NextAuth.js is an excellent choice. Here's how to set it up…
        </AIMessage>

        <AIBranchSelector from="assistant">
          <AIBranchPrevious />
          <AIBranchPage />
          <AIBranchNext />
        </AIBranchSelector>
      </div>
    </AIBranchMessages>
  </AIBranch>
);

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <Example />
    </div>
  );
}
`;export{e as default};