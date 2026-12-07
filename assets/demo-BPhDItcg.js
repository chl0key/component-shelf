var e=`"use client";

// From Cult UI (https://www.cult-ui.com/docs/components/halo-field), MIT. Copyright (c) 2023 Jordan-Gilliam.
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

import { useId, useState } from "react"
import { Mail } from "lucide-react"

import {
  HaloField,
  HaloFieldContent,
  HaloFieldDescription,
  HaloFieldError,
  HaloFieldLabel,
} from "./cult-halo-field"
import { HaloInput, HaloTextarea } from "../cult-halo-input/cult-halo-input"

const EMAIL_LIKE = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/

export default function HaloFieldDemo() {
  const emailId = useId()
  const bioId = useId()
  const [email, setEmail] = useState("")
  const [showEmailError, setShowEmailError] = useState(false)
  const emailInvalid = showEmailError && !EMAIL_LIKE.test(email)

  return (
    <main className="flex w-full flex-col items-center justify-center">
      <div className="flex w-full max-w-md flex-col gap-12">
        <section className="space-y-3">
          <h2 className="font-semibold text-foreground text-lg tracking-tight">
            Field + input
          </h2>
          <p className="text-pretty text-muted-foreground text-sm">
            Groups a label with an input, helper text, and optional validation
            messages in a frosted shell with an animated rim.
          </p>
          <HaloField>
            <HaloFieldLabel htmlFor={emailId}>Email</HaloFieldLabel>
            <HaloFieldContent>
              <HaloInput
                aria-invalid={emailInvalid}
                autoComplete="email"
                id={emailId}
                invalid={emailInvalid}
                leadingSlot={<Mail aria-hidden />}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                type="email"
                value={email}
              />
              <HaloFieldDescription>
                We’ll only use this for account updates.
              </HaloFieldDescription>
              {emailInvalid ? (
                <HaloFieldError>Enter a valid email address.</HaloFieldError>
              ) : null}
            </HaloFieldContent>
          </HaloField>
          <button
            className="rounded-md border border-border px-3 py-1.5 font-medium text-foreground text-sm fine-hover:hover:bg-muted"
            onClick={() => setShowEmailError((v) => !v)}
            type="button"
          >
            Toggle validation (demo)
          </button>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-foreground text-lg tracking-tight">
            Textarea
          </h2>
          <HaloField>
            <HaloFieldLabel htmlFor={bioId}>Bio</HaloFieldLabel>
            <HaloFieldContent>
              <HaloTextarea
                id={bioId}
                placeholder="A few lines about you…"
                rows={5}
              />
              <HaloFieldDescription>
                Optional — shown on your profile.
              </HaloFieldDescription>
            </HaloFieldContent>
          </HaloField>
        </section>
      </div>
    </main>
  )
}
`;export{e as default};