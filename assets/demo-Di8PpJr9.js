var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/interactive-timeline.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: based on the upstream demo; imports point at files on this shelf, default-exported for the gallery.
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

import { InteractiveTimeline } from "./easy-interactive-timeline";

export default function Demo() {
return (
        <div className="w-full">
          <InteractiveTimeline
            items={[
              {
                id: 'step-1',
                title: 'Build & Tree-Shaking Verification',
                timestamp: '10:42 AM · 48s',
                status: 'completed',
                tag: 'CI/CD',
                commitHash: '9f8a12bc',
                description:
                  'Production bundle analyzed with zero unreferenced dead code. All chunks under budget.',
                metrics: [
                  { label: 'Bundle Size', value: '142 KB' },
                  { label: 'Tree Shake', value: '99.4%' },
                  { label: 'Chunks', value: '8 total' },
                ],
                author: { name: 'Alex Rivera', role: 'Staff Eng' },
              },
              {
                id: 'step-2',
                title: 'Global Edge Layer Replication',
                timestamp: '10:43 AM · In Progress',
                status: 'in-progress',
                tag: 'Infra',
                commitHash: 'a81d4e77',
                description:
                  'Replicating immutable build layers across 32 regional edge locations worldwide.',
                metrics: [
                  { label: 'Active Edge Nodes', value: '28 / 32' },
                  { label: 'Edge Latency', value: '12 ms' },
                ],
                author: { name: 'Infra Bot', role: 'Automated' },
              },
              {
                id: 'step-3',
                title: 'Synthetic Canary Smoke Suite',
                timestamp: 'Pending · 120s est',
                status: 'pending',
                tag: 'QA',
                description:
                  'Executes 400 parallel headless browser journeys verifying checkout, auth, and webhooks.',
              },
              {
                id: 'step-4',
                title: 'Atomic DNS Traffic Cutover',
                timestamp: 'Pending',
                status: 'pending',
                tag: 'DNS',
                description:
                  'Zero-downtime blue/green routing switch to the freshly certified edge release.',
              },
            ]}
            defaultSelectedId="step-2"
          />
        </div>
      );
}
`;export{e as default};