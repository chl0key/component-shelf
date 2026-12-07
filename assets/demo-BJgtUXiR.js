var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/shortcut-keys-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, site ink and hairline colours swapped for shelf theme tokens.

import { useState } from "react";
import { ShortcutKeys } from "./shortcut-keys";

export default function Demo() {
  const [saves, setSaves] = useState(0);

  return (
    <div className="mx-auto flex w-full max-w-[340px] flex-col gap-1">
      <div className="flex items-center justify-between py-2">
        <ShortcutKeys className="w-full justify-between" keys={["shift", "s"]} label="Save draft" doneLabel="Saved" onTrigger={() => setSaves((n) => n + 1)} />
      </div>
      <div className="flex items-center justify-between py-2">
        <ShortcutKeys className="w-full justify-between" keys={["shift", "d"]} label="Duplicate" doneLabel="Duplicated" />
      </div>
      <div className="flex items-center justify-between py-2">
        <ShortcutKeys className="w-full justify-between" keys={["g", "h"]} label="Go home" doneLabel="Going" />
      </div>
      <p className="mt-3 text-[12.5px] tabular-nums text-muted-foreground">
        Press the keys on your keyboard. Saved {saves} {saves === 1 ? "time" : "times"}.
      </p>
    </div>
  );
}
`;export{e as default};