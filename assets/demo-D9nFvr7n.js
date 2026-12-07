var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/popover-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { useRef, useState } from "react";
import { Popover } from "./popover";

const people = [
  {
    id: "tl",
    first: "Ada",
    name: "Ada Lovelace",
    role: "Layout engine",
    at: "left-3 top-3",
  },
  {
    id: "tr",
    first: "Grace",
    name: "Grace Hopper",
    role: "Compilers",
    at: "right-3 top-3",
  },
  {
    id: "bl",
    first: "Alan",
    name: "Alan Kay",
    role: "Research",
    at: "left-3 bottom-3",
  },
  {
    id: "br",
    first: "Barbara",
    name: "Barbara Liskov",
    role: "Platform",
    at: "right-3 bottom-3",
  },
];

export default function Demo() {
  const field = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div ref={field} className="relative h-full w-full">
      {people.map((person) => (
        <div key={person.id} className={\`absolute \${person.at}\`}>
          <Popover
            label={\`\${person.name}, profile\`}
            side="top"
            boundary={field}
            open={open === person.id}
            onOpenChange={(next) => setOpen(next ? person.id : null)}
            trigger={person.first}
          >
            <div className="w-[196px]">
              <p className="text-[13px] font-medium text-foreground">
                {person.name}
              </p>
              <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                {person.role} · joined 2019
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                Two reviews open. Last shipped the docs shell on Tuesday.
              </p>
            </div>
          </Popover>
        </div>
      ))}
    </div>
  );
}
`;export{e as default};