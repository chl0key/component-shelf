var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/ai-suggestions.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import AIPromptInput from "../smooth-ai-prompt-input/smooth-ai-prompt-input";
import AISuggestions, {
  type AISuggestion,
} from "./smooth-ai-suggestions";
import { useState } from "react";

const STARTERS: AISuggestion[] = [
  { id: "1", label: "Forecast summer demand" },
  { id: "2", label: "Find waffle cone suppliers" },
  { id: "3", label: "Compare seasonal flavours" },
  { id: "4", label: "Draft a launch plan" },
  { id: "5", label: "Check cold-chain status" },
];

const FOLLOW_UPS: AISuggestion[] = [
  { id: "a", label: "Which flavours sell best in winter?" },
  { id: "b", label: "Compare gelato and soft serve margins" },
];

const Example = () => {
  const [draft, setDraft] = useState("");
  const [showFollowUps, setShowFollowUps] = useState(false);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-5 p-8">
      <AISuggestions
        label={showFollowUps ? "Follow-ups" : "Start with"}
        onSelect={(suggestion) => setDraft(suggestion.label)}
        suggestions={showFollowUps ? FOLLOW_UPS : STARTERS}
      />

      {/* A chip press fills the composer — the suggestion becomes the draft
          instead of sending straight away, so it stays editable. */}
      <AIPromptInput
        onSubmit={() => {
          setDraft("");
          setShowFollowUps(true);
        }}
        onValueChange={setDraft}
        value={draft}
      />

      <button
        className="w-fit rounded-full border border-border px-3 py-1.5 text-muted-foreground text-xs transition-colors hover:text-foreground"
        onClick={() => setShowFollowUps((current) => !current)}
        type="button"
      >
        Swap the set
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