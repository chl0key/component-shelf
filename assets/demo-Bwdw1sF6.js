var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/emoji-reaction.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import EmojiReaction, {
  type EmojiReactionItem,
} from "./smooth-emoji-reaction";
import { useState } from "react";

const EMOJI_LABELS: Record<string, string> = {
  "\\u{1F4AF}": "Nailed it",
  "\\u{1F60D}": "Love it",
  "\\u{1F389}": "Celebrate",
  "\\u{1F440}": "Eyes",
  "\\u{1F525}": "Fire",
  "\\u{1F680}": "Ship it",
};

const INITIAL_POST: EmojiReactionItem[] = [
  { count: 24, emoji: "\\u{1F44D}", id: "like", label: "Like", reacted: true },
  { count: 9, emoji: "\\u2764\\uFE0F", id: "love", label: "Love" },
  { count: 3, emoji: "\\u{1F602}", id: "haha", label: "Haha" },
];

const applyReaction = (
  current: EmojiReactionItem[],
  id: string,
  nextReacted: boolean
): EmojiReactionItem[] => {
  const existing = current.find((reaction) => reaction.id === id);
  if (existing) {
    return current.map((reaction) =>
      reaction.id === id
        ? {
            ...reaction,
            count: Math.max(0, (reaction.count ?? 0) + (nextReacted ? 1 : -1)),
            reacted: nextReacted,
          }
        : reaction
    );
  }
  // The picker reports an emoji that isn't in the bar yet — append it.
  return [
    ...current,
    {
      count: 1,
      emoji: id,
      id,
      label: EMOJI_LABELS[id] ?? "Reaction",
      reacted: true,
    },
  ];
};

function EmojiReactionDemo() {
  const [post, setPost] = useState(INITIAL_POST);
  return (
    <div className="flex min-h-56 w-full items-center justify-center">
      <EmojiReaction
        burst
        onReact={(id, nextReacted) =>
          setPost((current) => applyReaction(current, id, nextReacted))
        }
        reactions={post}
        showPicker
        size="lg"
      />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <EmojiReactionDemo />
    </div>
  );
}
`;export{e as default};