var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/sidebar.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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
import { Sidebar, SidebarTrigger } from "./easy-sidebar";
import { SIDEBAR_DEMO_SECTIONS } from './demo-data';

export const SidebarDemo: React.FC = () => {
  const [active, setActive] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-[340px] w-full max-w-xl mx-auto overflow-hidden rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#0E0E10]">
      <Sidebar
        sections={SIDEBAR_DEMO_SECTIONS}
        activeId={active}
        onActiveChange={setActive}
        header={
          <div className="flex items-center gap-2.5">
            <div className="grid size-6 shrink-0 place-items-center rounded-md bg-neutral-900 text-xs font-semibold text-white dark:bg-white dark:text-neutral-900">
              e
            </div>
            <span className="text-sm font-medium">easyui</span>
          </div>
        }
        mobileOpen={mobileOpen}
        onMobileOpenChange={setMobileOpen}
      />
      <main className="flex flex-1 flex-col items-start gap-3 p-4">
        <SidebarTrigger onClick={() => setMobileOpen(true)} />
        <p className="text-xs text-muted-foreground">
          Press <kbd className="rounded border border-black/10 dark:border-white/15 px-1 text-[10px]">⌘B</kbd> to
          collapse — or shrink the window for the mobile drawer.
        </p>
      </main>
    </div>
  );
};

export default SidebarDemo;
`;export{e as default};