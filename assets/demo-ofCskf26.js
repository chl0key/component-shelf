var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/ai-message.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import AIMessage from "./smooth-ai-message";
import SiriOrb from "../smooth-siri-orb/smooth-siri-orb";

const ANSWER =
  "Rocky road is the one to retire — down 6% year on year and the weakest of the classics. Mint chip absorbs most of that volume on weekends.";

const Example = () => (
  <div className="mx-auto flex w-full max-w-xl flex-col gap-5 p-8">
    <AIMessage from="user" timestamp="14:31">
      Which flavour should we retire before Q4?
    </AIMessage>

    <AIMessage
      avatar={<SiriOrb size="26px" state="done" />}
      copyText={ANSWER}
      from="assistant"
      onRetry={() => {
        // Demo only.
      }}
      onVote={() => {
        // Demo only.
      }}
      timestamp="14:32"
    >
      {ANSWER}
    </AIMessage>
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