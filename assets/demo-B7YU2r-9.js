var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/pricing.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { Pricing } from "./easy-pricing";

export default function Demo() {
return (
        <div className="py-3 sm:py-6 w-full max-w-5xl mx-auto min-w-0">
          <Pricing
            freeTier={{
              name: 'Free',
              tagline: 'For personal & open-source projects',
              price: '$0',
              cadence: 'Forever',
              features: [
                'All components',
                'Copy & paste',
                'React + Tailwind',
                'MIT licensed',
              ],
              ctaLabel: 'Get started',
            }}
            proTier={{
              name: 'Pro',
              tagline: 'For production teams',
              price: '$29',
              cadence: 'One-time payment',
              features: [
                'Everything in Free',
                'Premium components',
                'Advanced animations',
                'Future updates',
              ],
              ctaLabel: 'Get Pro',
            }}
          />
        </div>
      );
}
`;export{e as default};