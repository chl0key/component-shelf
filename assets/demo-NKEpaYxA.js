var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/collapsible-banner-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { CollapsibleBanner } from "./collapsible-banner";

export default function Demo() {
  return (
    <div className="mx-auto w-full max-w-[420px] space-y-2">
      <CollapsibleBanner
        dismissible={false}
        title="Payments are degraded"
        description="Charges are queued and settle automatically once the provider recovers. Nothing is lost."
      />

      <CollapsibleBanner
        title="Storage is nearly full"
        description="This workspace is using 94% of its 10 GB."
        action={
          <button
            type="button"
            className="h-7 rounded-[7px] border border-border bg-muted/50 px-2.5 text-[11.5px] font-medium text-foreground transition-colors duration-150 hover:bg-muted"
          >
            Upgrade plan
          </button>
        }
      />
    </div>
  );
}
`;export{e as default};