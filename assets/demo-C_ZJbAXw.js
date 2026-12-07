var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/presence-avatars-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials, initials instead of remote avatar photos.

import { useState } from "react";
import {
  PresenceAvatars,
  type PresencePerson,
} from "./presence-avatars";

const POOL: PresencePerson[] = [
  { id: "ana", name: "Ana Ruiz" },
  { id: "ivo", name: "Ivo Bergman" },
  { id: "noor", name: "Noor Haddad" },
  { id: "kei", name: "Kei Tanaka" },
  { id: "sam", name: "Sam Okonkwo" },
  { id: "lila", name: "Lila Fontaine" },
  { id: "gus", name: "Gus Martel" },
  { id: "mira", name: "Mira Sandoval" },
];

const cap = "border border-border bg-background shadow-xs transition-transform active:translate-y-px h-8 rounded-[7px] px-2.5 text-[12px] font-medium text-foreground/80";

export default function Demo() {
  const [here, setHere] = useState<string[]>(["ana", "ivo", "noor"]);
  const people = here
    .map((id) => POOL.find((p) => p.id === id))
    .filter(Boolean) as PresencePerson[];

  return (
    <div className="mx-auto flex w-full max-w-[340px] flex-col items-center gap-7">
      <PresenceAvatars
        people={people}
        max={4}
        size={48}
        overlap={14}
        label="On this board"
      />
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() =>
            setHere((ids) => {
              const next = POOL.find((p) => !ids.includes(p.id));
              return next ? [...ids, next.id] : ids;
            })
          }
          className={cap}
        >
          Someone joins
        </button>
        <button
          type="button"
          onClick={() => setHere((ids) => ids.slice(1))}
          className={cap}
        >
          Longest here leaves
        </button>
      </div>
    </div>
  );
}
`;export{e as default};