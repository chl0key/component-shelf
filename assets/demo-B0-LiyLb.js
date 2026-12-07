var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/pagination-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { Pagination } from "./pagination";

export default function Demo() {
  return (
    <div className="grid w-full place-items-center">
      <Pagination count={12} defaultPage={1} label="Search results" />
    </div>
  );
}
`;export{e as default};