var e=`import { CheckCircle, RefreshCw } from "lucide-react";
import { useState } from "react";
import { OtpSlots } from "./smooth-otp-slots";

export default function Demo() {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"typing" | "checking" | "done">("typing");
  return (
    <div className="smooth-scope flex w-[340px] flex-col items-center gap-4 rounded-xl border border-border bg-background p-5 text-center">
      <div>
        <p className="text-lg font-semibold text-foreground">Verify your code</p>
        <p className="text-sm text-muted-foreground">Enter the 6-digit code sent to your device</p>
      </div>
      <OtpSlots
        maxLength={6}
        onChange={setValue}
        onComplete={() => {
          setState("checking");
          window.setTimeout(() => setState("done"), 1500);
        }}
        value={value}
      />
      {state === "checking" ? (
        <p className="flex items-center gap-2 text-sm text-muted-foreground"><RefreshCw className="size-4 animate-spin" /> Checking code...</p>
      ) : state === "done" ? (
        <p className="flex items-center gap-2 text-sm text-green-600"><CheckCircle className="size-4" /> Code verified</p>
      ) : null}
      <button
        className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted"
        onClick={() => {
          setValue("");
          setState("typing");
        }}
        type="button"
      >
        Reset
      </button>
    </div>
  );
}
`;export{e as default};