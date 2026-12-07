var e=`"use client";

// From ThreeUI Community (https://github.com/MengTo/threeui/blob/main/src/shaders/article-headings/ArticleHeadings.tsx), MIT. Copyright (c) 2026 Meng To.
// Adapted for Chloe's component shelf: stylesheet rules rewritten as Tailwind with theme tokens (replaces the dark/light mode prop); label and entries are props.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { startArticleHeadingDecode } from "./articleHeadingDecode";

export type ArticleHeadingEntry = { title: string; meta?: string };

export type ArticleHeadingsProps = {
  label?: string;
  entries?: ArticleHeadingEntry[];
  duration?: number;
  stagger?: number;
  scrambleLength?: number;
  preserveChance?: number;
  tailChance?: number;
  className?: string;
};

export const ARTICLE_HEADINGS_DEFAULTS = {
  duration: 560,
  stagger: 140,
  scrambleLength: 10,
  preserveChance: 0.3,
  tailChance: 0.18,
} as const;

const DEFAULT_ENTRIES: ArticleHeadingEntry[] = [
  { title: "Context Is Infrastructure, Not a Prompt", meta: "SYSTEMS NOTE · 8 MIN" },
  { title: "The Last Mile Is Verification", meta: "FIELD GUIDE · 11 MIN" },
];

const mono = "font-mono text-[clamp(8px,0.85cqw,10px)] tracking-[0.06em] text-muted-foreground";

export function ArticleHeadings({ label = "FIELD NOTES", entries = DEFAULT_ENTRIES, className = "", ...props }: ArticleHeadingsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const options = { ...ARTICLE_HEADINGS_DEFAULTS, ...props };
  const entryKey = entries.map((entry) => entry.title).join("|");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return startArticleHeadingDecode(root, options);
  }, [options.duration, options.preserveChance, options.scrambleLength, options.stagger, options.tailChance, entryKey]);

  return (
    <div
      ref={rootRef}
      className={cn(
        "@container relative isolate grid h-full w-full min-h-0 min-w-0 overflow-hidden bg-background px-[clamp(20px,6.2cqw,86px)] py-[clamp(20px,5.4cqw,74px)] text-foreground",
        className,
      )}
      style={{ gridTemplateRows: \`auto repeat(\${entries.length}, 1fr)\` }}
    >
      <div className={cn(mono, "flex justify-between pb-[clamp(14px,2.6cqw,30px)] leading-none tracking-[0.12em]")}>
        <span>{label}</span>
        <span>{String(entries.length).padStart(2, "0")} ENTRIES</span>
      </div>
      {entries.map((entry, index) => (
        <article
          key={entry.title}
          className="grid grid-cols-[clamp(28px,4cqw,56px)_minmax(0,1fr)_auto] items-center gap-[clamp(10px,2.2cqw,30px)] border-t border-border"
        >
          <span className={mono}>{String(index + 1).padStart(2, "0")}</span>
          <h2 data-article-heading className="m-0 text-[clamp(18px,3.2cqw,44px)] leading-[1.08] font-semibold tracking-[-0.02em]">
            {entry.title}
          </h2>
          <span className={cn(mono, "text-right")}>{entry.meta}</span>
        </article>
      ))}
    </div>
  );
}
`;export{e as default};