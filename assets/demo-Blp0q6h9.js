var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/icon-morph-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { IconMorph } from "./icon-morph";

export default function Demo() {
  return (
    <div className="flex items-center justify-center gap-3">
      <IconMorph preset="play-pause" semantics="pressed" />
      <IconMorph preset="menu-close" semantics="expanded" />
    </div>
  );
}
`;export{e as default};