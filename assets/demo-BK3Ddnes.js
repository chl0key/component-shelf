var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/heat-cells-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import.

import { HeatCells } from "./heat-cells";

const START = Date.UTC(2026, 6, 6);
const DAY = 86_400_000;

const DATA = Array.from({ length: 119 }, (_, i) => {
  const date = new Date(START + i * DAY);
  const weekend = date.getUTCDay() === 0 || date.getUTCDay() === 6;
  const wave = Math.sin(i * 0.31) + Math.sin(i * 0.083 + 1.4);
  const noise = ((i * 7919) % 13) / 13;
  const raw = (weekend ? 0.25 : 1) * (wave + 1.6) * 3.4 + noise * 4 - 2.2;
  return {
    label: date.toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }),
    value: Math.max(0, Math.round(raw)),
  };
});

export default function Demo() {
  return (
    <div className="flex justify-center">
      <HeatCells data={DATA} label="Commits, last 17 weeks" unit="commits" tone="green" />
    </div>
  );
}
`;export{e as default};