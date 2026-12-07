var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/sheet.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import React from 'react';
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetBody, SheetFooter, SheetClose } from "./easy-sheet";

export const SheetDemo: React.FC = () => (
  <Sheet>
    <SheetTrigger className="h-9 rounded-lg bg-[var(--foreground)] px-4 text-xs font-medium text-[var(--background)] cursor-pointer">
      Open sheet
    </SheetTrigger>
    <SheetContent side="right">
      <SheetHeader>
        <SheetTitle>Edit profile</SheetTitle>
        <SheetDescription>
          Make changes, then save. Drag the sheet right — or swipe on touch — to dismiss.
        </SheetDescription>
      </SheetHeader>
      <SheetBody>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">Name</label>
            <input
              defaultValue="Suraj Maurya"
              className="h-9 w-full rounded-lg border border-neutral-200 bg-transparent px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-neutral-400/40 dark:border-neutral-800 dark:focus-visible:ring-neutral-600/50"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">Email</label>
            <input
              defaultValue="suraj@easyui.site"
              className="h-9 w-full rounded-lg border border-neutral-200 bg-transparent px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-neutral-400/40 dark:border-neutral-800 dark:focus-visible:ring-neutral-600/50"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">Bio</label>
            <textarea
              rows={3}
              defaultValue="Building tactile, micro-animated React components."
              className="w-full rounded-lg border border-neutral-200 bg-transparent px-3 py-2 text-sm outline-none resize-none focus-visible:ring-2 focus-visible:ring-neutral-400/40 dark:border-neutral-800 dark:focus-visible:ring-neutral-600/50"
            />
          </div>
        </div>
      </SheetBody>
      <SheetFooter>
        <SheetClose className="h-9 rounded-lg px-3 text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white">
          Cancel
        </SheetClose>
        <SheetClose className="h-9 rounded-lg bg-neutral-900 px-4 text-sm text-white dark:bg-white dark:text-neutral-900">
          Save
        </SheetClose>
      </SheetFooter>
    </SheetContent>
  </Sheet>
);

export default SheetDemo;
`;export{e as default};