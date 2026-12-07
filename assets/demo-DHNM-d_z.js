var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/snap-carousel-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { SnapCarousel } from "./snap-carousel";

const ROOMS = [
  { id: "atrium", name: "Atrium", line: "North light, all afternoon" },
  { id: "stair", name: "Stair hall", line: "Travertine, half a step out" },
  { id: "kitchen", name: "Kitchen", line: "Oak run, brass where hands land" },
  { id: "library", name: "Library", line: "Iron shelves, no plastic in reach" },
  { id: "terrace", name: "Terrace", line: "Brick, best at dusk" },
];

export default function Demo() {
  return (
    <div className="mx-auto w-full max-w-[440px]">
      <SnapCarousel label="Rooms" peek={48} gap={10}>
        {ROOMS.map((room, i) => (
          <figure key={room.id} className="border border-border bg-background shadow-sm rounded-[11px] p-[5px]">
            <div className="border border-border bg-muted/50 relative grid h-[104px] place-items-center rounded-[9px]">
              <div className="text-center">
                <p className="text-[15px] font-medium text-foreground">{room.name}</p>
                <p className="mt-1 text-[11.5px] text-muted-foreground">{room.line}</p>
              </div>
              <span className="absolute bottom-1.5 right-2.5 font-mono text-[9.5px] tabular-nums text-muted-foreground">
                {String(i + 1).padStart(2, "0")} · {String(ROOMS.length).padStart(2, "0")}
              </span>
            </div>
          </figure>
        ))}
      </SnapCarousel>
    </div>
  );
}
`;export{e as default};