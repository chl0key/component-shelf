var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/hold-to-confirm-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { HoldToConfirm } from "./hold-to-confirm";

export default function Demo() {
  return (
    <div className="flex justify-center">
      <HoldToConfirm
        onConfirm={() => {}}
        confirmLabel="Workspace deleted"
      >
        Hold to delete workspace
      </HoldToConfirm>
    </div>
  );
}
`;export{e as default};