var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/stat-card.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { StatCard, StatGrid } from "./easy-stat-card";
import { fullFmt } from "./chart-primitives";
import {

  DASHBOARD_CHURN,
  DASHBOARD_CONVERSION,
  DASHBOARD_DAYS,
  DASHBOARD_REVENUE,
  DASHBOARD_USERS,
} from './chart-demo-data';




const money = (n: number) => \`$\${fullFmt.format(Math.round(n))}\`;

export default function Demo() {

  return (
    <div className="w-full max-w-5xl min-w-0">
      <StatGrid>
        <StatCard
          label="Revenue"
          value={DASHBOARD_REVENUE[13]}
          previous={DASHBOARD_REVENUE[0]}
          trend={DASHBOARD_REVENUE}
          trendLabels={DASHBOARD_DAYS}
          format={money}
          period="Last 14 days"
          color="#6d7cff"
        />
        <StatCard
          label="Active users"
          value={DASHBOARD_USERS[13]}
          previous={DASHBOARD_USERS[0]}
          trend={DASHBOARD_USERS}
          trendLabels={DASHBOARD_DAYS}
          format={(n: number) => fullFmt.format(Math.round(n))}
          period="Last 14 days"
          color="#34d1bf"
        />
        <StatCard
          label="Conversion"
          value={DASHBOARD_CONVERSION[13]}
          previous={DASHBOARD_CONVERSION[0]}
          trend={DASHBOARD_CONVERSION}
          trendLabels={DASHBOARD_DAYS}
          format={(n: number) => \`\${n.toFixed(2)}%\`}
          period="Last 14 days"
          color="#ffb44c"
        />
        <StatCard
          label="Churn"
          value={DASHBOARD_CHURN[13]}
          previous={DASHBOARD_CHURN[0]}
          trend={DASHBOARD_CHURN}
          trendLabels={DASHBOARD_DAYS}
          format={(n: number) => \`\${n.toFixed(2)}%\`}
          goodWhen="down"
          period="Last 14 days"
          color="#ff6b8b"
        />
      </StatGrid>
    </div>
  );
}
`;export{e as default};