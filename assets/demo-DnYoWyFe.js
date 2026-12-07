var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/loading-button-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { LoadingButton } from "./loading-button";

function publish() {
  return new Promise((resolve) => setTimeout(resolve, 1600));
}

export default function Demo() {
  return (
    <div className="flex justify-center">
      <LoadingButton onAction={publish} successLabel="Published">
        Publish
      </LoadingButton>
    </div>
  );
}
`;export{e as default};