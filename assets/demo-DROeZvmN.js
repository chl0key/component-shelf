var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/reaction-bar-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, site ink and hairline colours swapped for shelf theme tokens.

import { ReactionBar, type Reaction } from "./reaction-bar";

const REACTIONS: Reaction[] = [
  { id: "love", emoji: "❤️", label: "Love", count: 48, tone: "pink" },
  { id: "fire", emoji: "🔥", label: "Fire", count: 47, tone: "orange" },
  { id: "clap", emoji: "👏", label: "Applause", count: 31, tone: "amber" },
  { id: "rocket", emoji: "🚀", label: "Ship it", count: 31, tone: "violet" },
  { id: "eyes", emoji: "👀", label: "Watching", count: 12, tone: "blue" },
];

export default function Demo() {
  return (
    <div className="flex justify-center">
      <ReactionBar reactions={REACTIONS} defaultValue="love" label="Reactions to the release" />
    </div>
  );
}
`;export{e as default};