var e=`import { useRef, useState } from "react";
import { Alert, AlertClose, AlertContent, AlertDescription, AlertIcon, AlertTitle } from "./beui-alert";

export default function Demo() {
  const [open, setOpen] = useState(true);
  const showRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="w-[340px] space-y-4">
      <Alert variant="info" open={open} onOpenChange={setOpen} returnFocusRef={showRef}>
        <AlertIcon />
        <AlertContent>
          <AlertTitle>A little heads up</AlertTitle>
          <AlertDescription>Your changes are saved automatically as you work.</AlertDescription>
        </AlertContent>
        <AlertClose />
      </Alert>
      <button type="button" ref={showRef} onClick={() => setOpen(true)} disabled={open} className="rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-40">Show alert</button>
    </div>
  );
}
`;export{e as default};