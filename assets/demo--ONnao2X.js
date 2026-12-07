var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/floating-label-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { FloatingLabelInput } from "./floating-label";

export default function Demo() {
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-[320px]">
        <FloatingLabelInput
          label="Account reference"
          hint="Printed on the statement header."
          maxLength={16}
        />
      </div>
    </div>
  );
}
`;export{e as default};