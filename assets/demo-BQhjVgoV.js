var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/breadcrumb.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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
import { Home } from 'lucide-react';
import { cn } from "@/lib/utils";
import { Breadcrumb } from "./easy-breadcrumb";

export const BreadcrumbDemo: React.FC = () => {
  const [sep, setSep] = useState<'chevron' | 'slash'>('chevron');
  const items = [
    { label: 'Home', href: '#', icon: <Home className="size-4" /> },
    { label: 'Components', href: '#' },
    { label: 'Navigation', href: '#' },
    { label: 'EasyUI', href: '#' },
    { label: 'Breadcrumb' },
  ];

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-4 w-full max-w-xl">
      <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
        <span>Separator style:</span>
        <button
          type="button"
          onClick={() => setSep('chevron')}
          className={cn(
            'px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition',
            sep === 'chevron'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
              : 'border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
          )}
        >
          Chevron
        </button>
        <button
          type="button"
          onClick={() => setSep('slash')}
          className={cn(
            'px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition',
            sep === 'slash'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
              : 'border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
          )}
        >
          Slash
        </button>
      </div>

      <div className="w-full flex justify-center p-4 rounded-xl border border-[var(--border)] bg-[var(--background)] shadow-xs overflow-x-auto">
        <Breadcrumb items={items} separator={sep} maxItems={4} />
      </div>
    </div>
  );
};

export default BreadcrumbDemo;
`;export{e as default};