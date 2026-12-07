var e=`"use client"

// From Cult UI (https://www.cult-ui.com/docs/components/halo-tabs), MIT. Copyright (c) 2023 Jordan-Gilliam.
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

import {
  HaloTabs,
  HaloTabsContent,
  HaloTabsIndicator,
  HaloTabsList,
  HaloTabsTrigger,
} from "./cult-halo-tabs"

export default function HaloTabsDemo() {
  return (
    <div>
      <section className="space-y-3">
        <h2 className="font-semibold text-foreground text-lg tracking-tight">
          Tabs — underline
        </h2>
        <HaloTabs className="w-full min-w-96 max-w-96" defaultValue="overview">
          <HaloTabsList variant="underline">
            <HaloTabsTrigger value="overview">Overview</HaloTabsTrigger>
            <HaloTabsTrigger value="usage">Usage</HaloTabsTrigger>
            <HaloTabsTrigger value="billing">Billing</HaloTabsTrigger>
            <HaloTabsIndicator variant="underline" />
          </HaloTabsList>
          <HaloTabsContent value="overview">
            Project summary, health metrics, and rollouts for the current
            workspace.
          </HaloTabsContent>
          <HaloTabsContent value="usage">
            API volume, seat counts, and rate limits for the billing period in
            view.
          </HaloTabsContent>
          <HaloTabsContent value="billing">
            Invoices, payment methods, and tax details for this account and
            billing.
          </HaloTabsContent>
        </HaloTabs>

        <h2 className="font-semibold text-foreground text-lg tracking-tight">
          Tabs — pill
        </h2>
        <HaloTabs className="w-full min-w-96 max-w-96" defaultValue="design">
          <HaloTabsList variant="pill">
            <HaloTabsTrigger value="design">Design</HaloTabsTrigger>
            <HaloTabsTrigger value="code">Code</HaloTabsTrigger>
            <HaloTabsTrigger value="preview">Preview</HaloTabsTrigger>
            <HaloTabsIndicator variant="pill" />
          </HaloTabsList>
          <HaloTabsContent value="design">
            Tokens, spacing, and motion aligned with the polished surfaces.
          </HaloTabsContent>
          <HaloTabsContent value="code">
            Implementation notes and props for each primitive.
          </HaloTabsContent>
          <HaloTabsContent value="preview">
            Live preview of the active variant.
          </HaloTabsContent>
        </HaloTabs>
      </section>
    </div>
  )
}
`;export{e as default};