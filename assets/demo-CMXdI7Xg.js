var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/long-press-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { useState } from "react";
import { LongPressButton } from "./long-press";

export default function Demo() {
  const [archived, setArchived] = useState(false);

  return (
    <div className="flex justify-center">
      <LongPressButton onLongPress={() => setArchived((v) => !v)}>
        <span className="grid text-left">
          <span
            className={\`col-start-1 row-start-1 \${archived ? "invisible" : ""}\`}
          >
            Hold to archive
          </span>
          <span
            className={\`col-start-1 row-start-1 \${archived ? "" : "invisible"}\`}
          >
            Hold to restore
          </span>
        </span>
      </LongPressButton>
    </div>
  );
}
`;export{e as default};