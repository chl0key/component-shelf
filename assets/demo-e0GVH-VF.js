var e=`"use client";

// From Cult UI (https://www.cult-ui.com/docs/components/ai-instructions), MIT. Copyright (c) 2023 Jordan-Gilliam.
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

import { useState } from "react"

import {
  Instruction,
  Instructions,
  InstructionsContent,
  InstructionsCreateDialog,
  InstructionsCreateTrigger,
  InstructionsEmpty,
  InstructionsFooter,
  InstructionsGroup,
  InstructionsItem,
  InstructionsList,
  InstructionsSearch,
  InstructionsTrigger,
} from "./cult-ai-instructions"

const SAMPLE_INSTRUCTIONS: Instruction[] = [
  {
    id: "concise",
    title: "Be Concise",
    description: "Keep responses short and to the point",
    content:
      "Provide brief, focused responses. Avoid unnecessary elaboration unless specifically requested. Get to the point quickly.",
  },
  {
    id: "code-examples",
    title: "Include Code Examples",
    description: "Always include relevant code snippets",
    content:
      "When explaining technical concepts, always include working code examples that demonstrate the concept. Use appropriate syntax highlighting.",
  },
  {
    id: "explain-reasoning",
    title: "Explain Your Reasoning",
    description: "Walk through your thought process step by step",
    content:
      "Before providing a solution, explain the reasoning behind your approach. Break down complex problems into smaller steps.",
  },
  {
    id: "typescript",
    title: "Prefer TypeScript",
    description: "Use TypeScript over JavaScript when possible",
    content:
      "Write all code examples in TypeScript with proper type annotations. Include interfaces and type definitions.",
  },
  {
    id: "accessibility",
    title: "Consider Accessibility",
    description: "Ensure solutions are accessible to all users",
    content:
      "Include ARIA attributes, semantic HTML, keyboard navigation support, and screen reader considerations in all UI-related code.",
  },
]

export default function AiInstructionsDemo() {
  const [activeInstructions, setActiveInstructions] = useState<string[]>([
    "concise",
  ])
  const [instructions, setInstructions] =
    useState<Instruction[]>(SAMPLE_INSTRUCTIONS)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="bg-card rounded-lg border p-4">
        <p className="text-muted-foreground mb-3 text-sm">
          Configure AI behavior with custom instructions. Click the button below
          to manage your active instructions.
        </p>
        <Instructions
          instructions={instructions}
          onInstructionsChange={setInstructions}
          onValueChange={setActiveInstructions}
          value={activeInstructions}
        >
          <InstructionsTrigger />
          <InstructionsContent>
            <InstructionsSearch />
            <InstructionsList>
              <InstructionsEmpty />
              <InstructionsGroup heading="Available Instructions">
                {instructions.map((instruction) => (
                  <InstructionsItem
                    instruction={instruction}
                    key={instruction.id}
                  />
                ))}
              </InstructionsGroup>
            </InstructionsList>
            <InstructionsFooter>
              <InstructionsCreateTrigger />
            </InstructionsFooter>
          </InstructionsContent>
          <InstructionsCreateDialog />
        </Instructions>
      </div>
      {activeInstructions.length > 0 && (
        <div className="bg-muted/50 rounded-lg border p-3">
          <p className="mb-2 text-xs font-medium">
            Active ({activeInstructions.length}):
          </p>
          <div className="flex flex-wrap gap-1.5">
            {activeInstructions.map((id) => {
              const instruction = instructions.find((i) => i.id === id)
              return instruction ? (
                <span
                  className="bg-primary/10 text-primary rounded-md px-2 py-0.5 text-xs"
                  key={id}
                >
                  {instruction.title}
                </span>
              ) : null
            })}
          </div>
        </div>
      )}
    </div>
  )
}
`;export{e as default};