var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/ripple-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { Ripple } from "./ripple";

export default function Demo() {
  return (
    <div className="flex justify-center">
      <Ripple className="h-11 px-6">Tap anywhere on me</Ripple>
    </div>
  );
}
`;export{e as default};