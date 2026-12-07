var e=`"use client";

import type { CSSProperties } from "react";
import { Toaster, toast } from "./sonner-toaster";

const ID = "shelf-sonner-demo";

// Map Sonner's neutral palette onto the shelf's theme tokens so it follows light/dark.
const tokens = {
  "--width": "300px",
  "--normal-bg": "var(--background)",
  "--normal-border": "var(--border)",
  "--normal-text": "var(--foreground)",
} as CSSProperties;

const buttons = [
  { label: "Default", run: () => toast("Event has been created", { toasterId: ID }) },
  {
    label: "Description",
    run: () =>
      toast("Saved to drafts", { description: "Monday, 14 October at 9:00", toasterId: ID }),
  },
  { label: "Success", run: () => toast.success("Changes published", { toasterId: ID }) },
  {
    label: "Action",
    run: () =>
      toast("File moved to trash", {
        toasterId: ID,
        action: { label: "Undo", onClick: () => toast("Restored", { toasterId: ID }) },
      }),
  },
  {
    label: "Promise",
    run: () =>
      toast.promise(new Promise((r) => setTimeout(r, 1500)), {
        loading: "Uploading…",
        success: "Upload complete",
        error: "Upload failed",
        toasterId: ID,
      }),
  },
];

export default function Demo() {
  return (
    // The transform makes this box the containing block for Sonner's fixed-position
    // toaster, so toasts stack inside the stage instead of the page corner.
    <div className="relative flex h-[200px] w-[340px] max-w-full flex-col items-center overflow-hidden pt-4 [transform:translateZ(0)]">
      <div className="flex flex-wrap justify-center gap-1.5">
        {buttons.map((b) => (
          <button
            key={b.label}
            type="button"
            onClick={b.run}
            className="rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
          >
            {b.label}
          </button>
        ))}
      </div>
      <Toaster id={ID} position="bottom-center" offset={12} mobileOffset={12} style={tokens} />
    </div>
  );
}
`;export{e as default};