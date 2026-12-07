var e=`"use client"

// From Cult UI (https://www.cult-ui.com/docs/components/agent-suggest-card-stack), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: based on the upstream demo, imports point at files on this shelf.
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

import { AgentSuggestCardStack } from "./cult-agent-suggest-card-stack"
import type { SuggestionItem } from "./cult-agent-suggest-card-stack"

const sampleSuggestions: SuggestionItem[] = [
  {
    id: "1",
    title: "Update auth config",
    progress: 100,
    status: "success",
  },
  {
    id: "2",
    title: "Fix type errors",
    progress: 65,
    status: "mixed",
    mixedProgress: { success: 2, error: 1 },
  },
  {
    id: "3",
    title: "Add tests",
    progress: 0,
    status: "error",
  },
]

function AgentSuggestCardStackDemo() {
  return (
    <div className="flex items-center justify-center p-6">
      <AgentSuggestCardStack
        width={320}
        height={220}
        headerTitle="Suggestions"
        headerBadge="3"
        commitButtonText="Apply"
        suggestions={sampleSuggestions}
      />
    </div>
  )
}

export default AgentSuggestCardStackDemo
`;export{e as default};