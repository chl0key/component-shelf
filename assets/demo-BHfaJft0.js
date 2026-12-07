var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/tag-input-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { TagInput } from "./tag-input";

const START = ["motion", "focus order"];

export default function Demo() {
  return (
    <div className="mx-auto h-[150px] w-full max-w-[420px]">
      <TagInput defaultValue={START} max={6} placeholder="Add a topic" />
    </div>
  );
}
`;export{e as default};