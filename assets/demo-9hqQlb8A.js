var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/spring-switch-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, site ink and hairline colours swapped for shelf theme tokens.

import { useState } from "react";
import { SpringSwitch } from "./spring-switch";

const ROWS = [
  { id: "deploys", name: "Deploy previews", note: "A URL for every pull request" },
  { id: "alerts", name: "Spend alerts", note: "Email at 80% of the budget" },
  { id: "digest", name: "Weekly digest", note: "Mondays, 9:00" },
] as const;

export default function Demo() {
  const [on, setOn] = useState<Record<string, boolean>>({ deploys: true, alerts: false, digest: true });

  return (
    <ul className="mx-auto w-full max-w-[340px] divide-y divide-border">
      {ROWS.map((row) => (
        <li key={row.id} className="flex items-center justify-between gap-4 py-3">
          <span className="min-w-0">
            <span className="block text-[13.5px] font-medium text-foreground">{row.name}</span>
            <span className="block text-[12.5px] text-muted-foreground">{row.note}</span>
          </span>
          <SpringSwitch
            label={row.name}
            checked={on[row.id]}
            onCheckedChange={(next) => setOn((prev) => ({ ...prev, [row.id]: next }))}
          />
        </li>
      ))}
    </ul>
  );
}
`;export{e as default};