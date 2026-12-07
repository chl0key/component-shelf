var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/stack-unfold-panel.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { StackUnfoldPanel } from "./easy-stack-unfold-panel";

export default function Demo() {
return (
        <div className="py-6 w-full max-w-lg mx-auto">
          <StackUnfoldPanel
            cards={[
              {
                id: '1',
                title: 'Edge Compute Engine',
                subtitle: 'v2.4.0 High-throughput pipeline',
                content: 'Lightweight V8 isolates execute with zero cold-starts and under 5ms execution overhead globally.',
                badge: 'Core',
              },
              {
                id: '2',
                title: 'Zero-Allocation Parser',
                subtitle: 'Binary protocol serializer',
                content: 'Stream-based decoding without heap allocation penalty, optimizing CPU utilization during peak traffic.',
                badge: 'Protocol',
              },
              {
                id: '3',
                title: 'Cryptographic Attestation',
                subtitle: 'Hardware TPM integrity',
                content: 'Hardware-verified boot trust and per-request cryptographic telemetry verification.',
                badge: 'Security',
              },
            ]}
          />
        </div>
      );
}
`;export{e as default};