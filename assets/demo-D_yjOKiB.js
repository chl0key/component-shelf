var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/animated-list.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type { AnimatedListItem } from "./smooth-animated-list";
import AnimatedList from "./smooth-animated-list";
import { somePeople } from "../smooth-lib/smoothui-data/people";
import { useState } from "react";

type Activity = {
  avatar: string;
  id: string;
  message: string;
  name: string;
};

const MESSAGES = [
  "starred the repository",
  "opened a pull request",
  "left a comment",
  "merged a branch",
  "deployed to production",
  "created a new project",
];

const ACTIVITIES: Activity[] = somePeople(MESSAGES.length, 60).map(
  (person, index) => ({
    avatar: \`\${person.avatar}?tr=w-128,h-128,f-auto\`,
    id: person.id,
    message: MESSAGES[index],
    name: person.name,
  })
);

const buildItems = (): AnimatedListItem[] =>
  ACTIVITIES.map((activity) => ({
    content: (
      <div className="flex items-center gap-3 rounded-xl border border-foreground/10 bg-background px-3 py-2">
        <img
          alt={activity.name}
          className="size-8 shrink-0 rounded-full object-cover"
          height={32}
          src={activity.avatar}
          width={32}
        />
        <p className="text-foreground text-sm leading-snug">
          <span className="font-medium">{activity.name}</span>{" "}
          <span className="text-muted-foreground">{activity.message}</span>
        </p>
      </div>
    ),
    id: activity.id,
  }));

function AnimatedListDemo() {
  const [items] = useState<AnimatedListItem[]>(buildItems);
  const [lastClicked, setLastClicked] = useState<string | null>(null);

  return (
    <div className="mx-auto w-full max-w-md px-4 py-8">
      <AnimatedList
        className="w-full"
        feed
        feedInterval={1400}
        items={items}
        maxVisible={4}
        onItemClick={(id) => setLastClicked(id)}
        pauseOnHover
      />
      <p aria-live="polite" className="mt-4 text-muted-foreground text-xs">
        {lastClicked ? \`You selected: \${lastClicked}\` : null}
      </p>
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <AnimatedListDemo />
    </div>
  );
}
`;export{e as default};