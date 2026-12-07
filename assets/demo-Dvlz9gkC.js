var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/pinned-list.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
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

import type { PinnedListItem } from "./smooth-pinned-list";
import PinnedList from "./smooth-pinned-list";
import SmoothButton from "../smooth-button/smooth-button";
import {
  PenTool,
  FileText,
  GitPullRequest,
  Megaphone,
  MessageCircle,
  Rocket,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";

const MAX_PINNED = 4;

const ITEMS: PinnedListItem[] = [
  {
    icon: <MessageCircle className="size-4" />,
    id: "conv-nadia",
    meta: "“Numbers are in — they look good.”",
    title: "Nadia Ferreira",
  },
  {
    icon: <Rocket className="size-4" />,
    id: "team-launch",
    meta: "8 members · active now",
    title: "Launch War Room",
  },
  {
    icon: <FileText className="size-4" />,
    id: "doc-roadmap",
    meta: "Edited yesterday by Hiro",
    title: "Q3 Roadmap Draft",
  },
  {
    icon: <GitPullRequest className="size-4" />,
    id: "pr-registry",
    meta: "#482 · 2 approvals, 1 change requested",
    title: "feat: registry bundling",
  },
  {
    icon: <PenTool className="size-4" />,
    id: "design-tokens",
    meta: "3 new comments",
    title: "Design tokens · v4",
  },
  {
    icon: <Star className="size-4" />,
    id: "conv-hiro",
    meta: "“Shipping the fix tonight.”",
    title: "Hiro Tanaka",
  },
  {
    icon: <Users className="size-4" />,
    id: "team-support",
    meta: "12 members · 4 unread",
    title: "Customer Support",
  },
  {
    icon: <Megaphone className="size-4" />,
    id: "chan-announcements",
    meta: "Last post 3h ago",
    title: "Announcements",
  },
];

const DEFAULT_PINNED = ["conv-nadia", "team-launch", "doc-roadmap"];

function PinnedListDemo() {
  const [pinned, setPinned] = useState<string[]>(DEFAULT_PINNED);

  return (
    <div className="flex h-[26rem] w-full gap-4 overflow-hidden rounded-2xl border border-border bg-muted/30 p-4">
      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2.5">
        <header className="flex shrink-0 items-baseline justify-between gap-3">
          <h3 className="font-semibold text-base text-foreground tracking-tight">
            Inbox
          </h3>
          <span className="text-muted-foreground text-xs tabular-nums">
            {pinned.length} / {MAX_PINNED} pinned
          </span>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto pr-1">
          <PinnedList
            emptyPinnedMessage="Nothing pinned — pin a row to keep it up here."
            items={ITEMS}
            label="Inbox items"
            maxPinned={MAX_PINNED}
            onPinnedChange={setPinned}
            pinnedIds={pinned}
            showDivider
          />
        </div>
      </div>

      <aside className="hidden w-52 shrink-0 flex-col gap-3 rounded-xl border border-border bg-background/70 p-3 sm:flex">
        <div />

        <ul className="flex flex-col gap-1.5 text-muted-foreground text-xs">
          <li className="flex items-center gap-1.5">
            <kbd className="rounded border border-border bg-muted px-1.5 font-mono">
              ↑
            </kbd>
            <kbd className="rounded border border-border bg-muted px-1.5 font-mono">
              ↓
            </kbd>
            Move between rows
          </li>
          <li className="flex items-center gap-1.5">
            <kbd className="rounded border border-border bg-muted px-1.5 font-mono">
              P
            </kbd>
            Pin / unpin the focused row
          </li>
          <li className="flex items-center gap-1.5">
            <kbd className="rounded border border-border bg-muted px-1.5 font-mono">
              Home
            </kbd>
            <kbd className="rounded border border-border bg-muted px-1.5 font-mono">
              End
            </kbd>
            First / last
          </li>
        </ul>

        <div className="mt-auto flex flex-col gap-1.5">
          <SmoothButton
            onClick={() => setPinned(DEFAULT_PINNED)}
            size="xs"
            variant="outline"
          >
            Reset
          </SmoothButton>
          <SmoothButton
            disabled={pinned.length === 0}
            onClick={() => setPinned([])}
            size="xs"
            variant="ghost"
          >
            Unpin all
          </SmoothButton>
        </div>
      </aside>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <PinnedListDemo />
    </div>
  );
}
`;export{e as default};