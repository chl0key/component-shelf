var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/badge.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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
import { AnimatePresence } from "motion/react";
import { Badge } from "./easy-badge";

export const BadgeDemo: React.FC = () => {
  const [count, setCount] = useState(3);
  const [tags, setTags] = useState(['Next.js', 'Framer Motion', 'Tailwind', 'EasyUI']);

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-4 w-full max-w-xl">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Badge tone="success" dot pulse>Live status</Badge>
        <Badge variant="outline" tone="warning">Beta release</Badge>
        <Badge variant="soft" tone="neutral">Standard</Badge>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] p-1 shadow-2xs">
        <button
          type="button"
          aria-label="Decrease"
          onClick={() => setCount((c) => Math.max(0, c - 1))}
          className="grid size-7 place-items-center rounded-full text-sm font-semibold text-[var(--muted-foreground)] hover:bg-neutral-100 hover:text-[var(--foreground)] dark:hover:bg-neutral-800 transition active:scale-90 cursor-pointer"
        >
          -
        </button>
        <Badge variant="solid" tone="danger">{count}</Badge>
        <button
          type="button"
          aria-label="Increase"
          onClick={() => setCount((c) => c + 1)}
          className="grid size-7 place-items-center rounded-full text-sm font-semibold text-[var(--muted-foreground)] hover:bg-neutral-100 hover:text-[var(--foreground)] dark:hover:bg-neutral-800 transition active:scale-90 cursor-pointer"
        >
          +
        </button>
      </div>

      <div className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 flex flex-col items-center gap-2">
        <p className="text-xs text-[var(--muted-foreground)] font-medium">Removable Chips (with exit animations):</p>
        <div className="flex flex-wrap gap-2 justify-center">
          <AnimatePresence>
            {tags.map((tag) => (
              <Badge
                key={tag}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onRemove={() => setTags((prev) => prev.filter((t) => t !== tag))}
              >
                {tag}
              </Badge>
            ))}
          </AnimatePresence>
        </div>
        {tags.length === 0 && (
          <button
            type="button"
            onClick={() => setTags(['Next.js', 'Framer Motion', 'Tailwind', 'EasyUI'])}
            className="text-xs text-sky-500 hover:underline mt-1 cursor-pointer"
          >
            Reset tags
          </button>
        )}
      </div>
    </div>
  );
};

export default BadgeDemo;
`;export{e as default};