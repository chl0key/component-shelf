var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/product-tour.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { ProductTour } from "./easy-product-tour";

export const ProductTourDemoShowcase: React.FC = () => {
  const [open, setOpen] = useState(false);

  const steps = [
    { title: "Welcome aboard", body: "A quick tour of the essentials. Tap Next to move around (← → and Esc work too)." },
    { target: '[data-tour="stage-search"]', title: "Search anything", body: "Jump to any project, person or setting from one place.", placement: "bottom" as const },
    { target: '[data-tour="stage-new"]', title: "Start something new", body: "Projects live here. Create your first one in a click.", placement: "left" as const },
    { target: '[data-tour="stage-stats"]', title: "Numbers at a glance", body: "Revenue, active users and churn update in real time.", placement: "bottom" as const },
    { target: '[data-tour="stage-activity"]', title: "Stay in the loop", body: "Everything your team does lands in this live feed.", placement: "top" as const },
  ];

  const cardStyle = "rounded-2xl border border-[var(--border)] bg-card p-3 sm:p-4";

  return (
    <div className="w-full max-w-2xl flex flex-col gap-4 p-2 sm:p-4">
      <header className="flex items-center gap-2">
        <div
          data-tour="stage-search"
          className="flex h-9 flex-1 min-w-0 items-center gap-2 rounded-xl border border-[var(--border)] bg-card px-3 text-xs text-[var(--muted-foreground)]"
        >
          <Search className="w-3.5 h-3.5 text-[var(--muted-foreground)] shrink-0" />
          <span className="hidden sm:inline truncate">Search projects…</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="h-9 rounded-xl border border-[var(--border)] bg-card px-3 sm:px-3.5 text-xs font-medium text-[var(--foreground)] shadow-2xs hover:bg-[var(--foreground)] transition cursor-pointer whitespace-nowrap"
          >
            Start tour
          </button>
          <button
            type="button"
            data-tour="stage-new"
            className="h-9 rounded-xl bg-[var(--foreground)] px-3 sm:px-3.5 text-xs font-medium text-[var(--background)] shadow-2xs cursor-pointer whitespace-nowrap"
          >
            + New project
          </button>
        </div>
      </header>

      <div data-tour="stage-stats" className="grid grid-cols-3 gap-2 sm:gap-3">
        {[
          { label: "Revenue", val: "$48.2k" },
          { label: "Active users", val: "2,841" },
          { label: "Growth", val: "+24.8%" },
        ].map((item) => (
          <div key={item.label} className={cardStyle}>
            <p className="text-[11px] text-[var(--muted-foreground)]">{item.label}</p>
            <p className="mt-0.5 text-base sm:text-lg font-semibold tabular-nums text-[var(--foreground)]">
              {item.val}
            </p>
          </div>
        ))}
      </div>

      <div data-tour="stage-activity" className={\`\${cardStyle} min-h-24\`}>
        <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
          <p className="text-xs font-medium text-[var(--foreground)]">Recent Activity</p>
          <span className="text-[10px] text-emerald-500 font-medium">● Live</span>
        </div>
        <p className="mt-2 text-xs text-[var(--muted-foreground)]">
          Deployed release v2.4.0 to production · 2 minutes ago
        </p>
      </div>

      <p className="text-xs text-[var(--muted-foreground)] text-center px-2">
        Click &quot;Start tour&quot; to launch the spotlight walkthrough with spring physics and responsive card docking.
      </p>

      <ProductTour open={open} steps={steps} onClose={() => setOpen(false)} />
    </div>
  );
};

export default ProductTourDemoShowcase;
`;export{e as default};