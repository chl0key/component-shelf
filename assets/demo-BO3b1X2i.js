var e=`"use client"

// From Cult UI (https://www.cult-ui.com/docs/components/feature-poll), MIT. Copyright (c) 2023 Jordan-Gilliam.
// Adapted for Chloe's component shelf: based on the upstream demo, imports point at files on this shelf, shadcn/ui Button/Card/CardContent/CardDescription/CardHeader/CardTitle imports replaced with small local stand-ins.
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

import { FeaturePoll } from "./cult-feature-poll"

import { cn as shimCn } from "@/lib/utils"

// Small local stand-ins for the shadcn/ui pieces the upstream demo used.
function Button({ className, variant, size, ...props }: React.ComponentProps<"button"> & { variant?: string; size?: string }) {
  return (
    <button
      className={shimCn(
        "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50",
        variant === "outline" ? "border bg-background hover:bg-muted" : variant === "ghost" ? "hover:bg-muted" : variant === "secondary" ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground hover:bg-primary/90",
        size === "sm" ? "h-8 px-3" : size === "icon" ? "size-9" : size === "lg" ? "h-10 px-6" : "h-9 px-4",
        className
      )}
      {...props}
    />
  )
}

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={shimCn("rounded-xl border bg-card text-card-foreground shadow-sm", className)} {...props} />
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={shimCn("p-6 pt-0", className)} {...props} />
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={shimCn("text-sm text-muted-foreground", className)} {...props} />
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={shimCn("flex flex-col gap-1.5 p-6", className)} {...props} />
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={shimCn("leading-none font-semibold", className)} {...props} />
}

const features = [
  {
    id: "speed",
    label: "Faster builds",
    description: "Reduce compile and CI time",
  },
  {
    id: "dx",
    label: "Better DX",
    description: "Improved tooling and workflows",
  },
  {
    id: "docs",
    label: "Clearer docs",
    description: "More examples and guides",
  },
  { id: "a11y", label: "Accessibility", description: "Stronger a11y defaults" },
]

function FeaturePollBasicExample() {
  const [selected, setSelected] = useState<string>("")

  return (
    <div className="w-full max-w-lg">
      <FeaturePoll.Root
        onValueChange={(value) =>
          setSelected(Array.isArray(value) ? (value[0] ?? "") : value)
        }
        value={selected}
      >
        <FeaturePoll.Header>
          <FeaturePoll.Title>Which feature matters most?</FeaturePoll.Title>
          <FeaturePoll.Description>
            Pick one option to help us prioritize the roadmap.
          </FeaturePoll.Description>
        </FeaturePoll.Header>

        <FeaturePoll.Options>
          {features.map((feature) => (
            <FeaturePoll.Option key={feature.id} value={feature.id}>
              <FeaturePoll.Indicator />
              <div className="flex flex-1 flex-col gap-0.5">
                <FeaturePoll.Label>{feature.label}</FeaturePoll.Label>
                <span className="text-muted-foreground text-xs">
                  {feature.description}
                </span>
              </div>
            </FeaturePoll.Option>
          ))}
        </FeaturePoll.Options>
      </FeaturePoll.Root>
    </div>
  )
}

function FeaturePollWithResultsExample() {
  const [selected, setSelected] = useState<string>("")
  const [hasVoted, setHasVoted] = useState(false)

  const votes = {
    speed: 42,
    dx: 28,
    docs: 30,
    a11y: 18,
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Vote for the next release focus</CardTitle>
        <CardDescription>
          Results appear after you submit your vote.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FeaturePoll.Root
          hasVoted={hasVoted}
          onValueChange={(value) =>
            setSelected(Array.isArray(value) ? (value[0] ?? "") : value)
          }
          showResults
          value={selected}
          votes={votes}
        >
          <FeaturePoll.Options>
            {features.map((feature) => (
              <FeaturePoll.Option key={feature.id} value={feature.id}>
                <FeaturePoll.Indicator />
                <div className="flex flex-1 items-center justify-between gap-2">
                  <FeaturePoll.Label>{feature.label}</FeaturePoll.Label>
                  <FeaturePoll.Percentage />
                </div>
                <FeaturePoll.Progress />
              </FeaturePoll.Option>
            ))}
          </FeaturePoll.Options>

          <FeaturePoll.Footer />

          {!hasVoted && (
            <div className="pt-2">
              <Button
                className="w-full"
                disabled={!selected}
                onClick={() => setHasVoted(true)}
              >
                Submit Vote
              </Button>
            </div>
          )}
        </FeaturePoll.Root>
      </CardContent>
    </Card>
  )
}

function FeaturePollMultipleExample() {
  const [selected, setSelected] = useState<string[]>([])
  const [hasVoted, setHasVoted] = useState(false)

  const votes = {
    speed: 42,
    dx: 28,
    docs: 30,
    a11y: 18,
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Choose up to 2 priorities</CardTitle>
        <CardDescription>
          Select the features you want us to focus on next.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FeaturePoll.Root
          hasVoted={hasVoted}
          multiple
          onValueChange={(value) => setSelected(value as string[])}
          showResults
          value={selected}
          votes={votes}
        >
          <FeaturePoll.Options>
            {features.map((feature) => (
              <FeaturePoll.Option
                disabled={
                  !hasVoted &&
                  selected.length >= 2 &&
                  !selected.includes(feature.id)
                }
                key={feature.id}
                value={feature.id}
              >
                <FeaturePoll.Indicator />
                <FeaturePoll.Label>{feature.label}</FeaturePoll.Label>
                <FeaturePoll.Percentage />
              </FeaturePoll.Option>
            ))}
          </FeaturePoll.Options>

          <FeaturePoll.Footer />

          {!hasVoted && (
            <div className="pt-2">
              <Button
                className="w-full"
                disabled={selected.length === 0}
                onClick={() => setHasVoted(true)}
              >
                Submit {selected.length > 0 && \`(\${selected.length} selected)\`}
              </Button>
            </div>
          )}
        </FeaturePoll.Root>
      </CardContent>
    </Card>
  )
}

export default function FeaturePollDemo() {
  return (
    <div className="grid gap-8 md:grid-cols-1">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Basic</h3>
        <FeaturePollBasicExample />
      </div>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">With Results</h3>
        <FeaturePollWithResultsExample />
      </div>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Multiple Selection</h3>
        <FeaturePollMultipleExample />
      </div>
    </div>
  )
}
`;export{e as default};