var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/smart-comparison.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { SmartComparison } from "./easy-smart-comparison";

export default function Demo() {
return (
        <div className="w-full">
          <SmartComparison
            plans={[
              {
                id: 'hobby',
                name: 'Hobby',
                tagline: 'Ideal for prototyping & indie hackers',
                price: '$0',
                billingPeriod: 'mo',
                ctaText: 'Deploy Free',
              },
              {
                id: 'pro',
                name: 'Pro Team',
                tagline: 'High concurrency & edge bandwidth',
                price: '$29',
                billingPeriod: 'mo',
                featured: true,
                badge: 'Popular',
                ctaText: 'Start 14-Day Trial',
              },
              {
                id: 'enterprise',
                name: 'Enterprise',
                tagline: 'Dedicated compliance & custom SLAs',
                price: '$249',
                billingPeriod: 'mo',
                ctaText: 'Contact Sales',
              },
            ]}
            categories={[
              {
                id: 'compute',
                title: 'Compute & Edge Performance',
                features: [
                  {
                    id: 'concurrency',
                    name: 'Serverless Concurrency',
                    description: 'Simultaneous function invocations across regions',
                    values: { hobby: '10 nodes', pro: '250 nodes', enterprise: 'Unlimited' },
                  },
                  {
                    id: 'edge_routes',
                    name: 'Global Edge Routing',
                    description: 'Low-latency routing from 300+ PoPs worldwide',
                    values: { hobby: false, pro: true, enterprise: true },
                  },
                  {
                    id: 'warm_standby',
                    name: '0ms Cold Start Standby',
                    description: 'Keeps microVMs warm in background',
                    values: { hobby: false, pro: false, enterprise: true },
                  },
                ],
              },
              {
                id: 'security',
                title: 'Security & Governance',
                features: [
                  {
                    id: 'sso',
                    name: 'SAML / Okta SSO',
                    description: 'Enterprise identity provider federation',
                    values: { hobby: false, pro: true, enterprise: true },
                  },
                  {
                    id: 'audit_logs',
                    name: 'Immutable Audit Logs',
                    description: 'Cryptographically verified audit trail retention',
                    values: { hobby: '7 days', pro: '90 days', enterprise: '7 years' },
                  },
                ],
              },
            ]}
          />
        </div>
      );
}
`;export{e as default};