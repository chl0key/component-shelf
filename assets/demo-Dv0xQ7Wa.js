var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/peek-card.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { PeekCard } from "./easy-peek-card";

export default function Demo() {
return (
        <div className="py-12 w-full flex flex-col items-center justify-center gap-4">
          <PeekCard
            data={{
              title: 'Payment #3948',
              subtitle: 'Stripe Direct Charge',
              amount: '$249.00',
              status: 'Succeeded',
              customer: {
                name: 'Alexander Wright',
                email: 'alex.w@acme-corp.com',
              },
              timestamp: 'Oct 24, 2026 at 2:15 PM',
              metadata: [
                { label: 'Method', value: 'Mastercard •••• 4242' },
                { label: 'Fee', value: '$7.52 (3%)' },
                { label: 'Risk Score', value: 'Normal (08)' },
              ],
            }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] hover:bg-[#0E0E0E] border border-[#1F1F1F] hover:border-[#4A4A4A] text-xs font-mono text-[#FAFAFA] cursor-pointer transition-colors">
              Hover over: Payment #3948
            </span>
          </PeekCard>
          <p className="text-xs text-[#6B6B6B]">Contextual preview card emerging smoothly from trigger element</p>
        </div>
      );
}
`;export{e as default};