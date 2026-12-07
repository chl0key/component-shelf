var e=`// From Cult UI (https://www.cult-ui.com/docs/components/choice-poll), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: demo rewritten for the shelf (the upstream demo needed packages or shadcn/ui pieces the shelf does not have); sample content follows the upstream demo where there was one.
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

import { useState } from "react";
import { ChoicePoll } from "./cult-choice-poll";

const options = [
  { id: "tea", label: "Tea" },
  { id: "coffee", label: "Coffee" },
  { id: "matcha", label: "Matcha" },
];
const votes = { tea: 18, coffee: 31, matcha: 12 };

export default function Demo() {
  const [selected, setSelected] = useState("");
  const [hasVoted, setHasVoted] = useState(false);
  return (
    <div className="w-full max-w-sm space-y-3 p-4">
      <ChoicePoll.Root
        value={selected}
        onValueChange={(v) => setSelected(Array.isArray(v) ? (v[0] ?? "") : v)}
        showResults
        hasVoted={hasVoted}
        votes={votes}
      >
        <ChoicePoll.Header>
          <ChoicePoll.Title>Morning drink?</ChoicePoll.Title>
          <ChoicePoll.Description>Pick one, then submit to see results.</ChoicePoll.Description>
        </ChoicePoll.Header>
        <ChoicePoll.Options>
          {options.map((o) => (
            <ChoicePoll.Option key={o.id} value={o.id}>
              <ChoicePoll.Indicator />
              <ChoicePoll.Label>{o.label}</ChoicePoll.Label>
              <ChoicePoll.Percentage />
              <ChoicePoll.Progress />
            </ChoicePoll.Option>
          ))}
        </ChoicePoll.Options>
        <ChoicePoll.Footer />
      </ChoicePoll.Root>
      {!hasVoted && (
        <button
          type="button"
          disabled={!selected}
          onClick={() => setHasVoted(true)}
          className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          Submit vote
        </button>
      )}
    </div>
  );
}
`;export{e as default};