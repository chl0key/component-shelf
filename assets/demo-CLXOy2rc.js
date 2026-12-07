var e=`import { useCallback, useEffect, useRef, useState } from "react";
import UnlockFaceId, { type UnlockStatus } from "./smooth-unlock-face-id";

export default function Demo() {
  const [status, setStatus] = useState<UnlockStatus>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clear = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);
  useEffect(() => clear, [clear]);
  const run = (outcome: UnlockStatus) => {
    clear();
    setStatus("scanning");
    timer.current = setTimeout(() => setStatus(outcome), 1700);
  };
  return (
    <div className="smooth-scope flex flex-col items-center gap-6">
      <UnlockFaceId
        errorMessage="Face not recognized. Tap to try again."
        label={status === "error" ? "Retry Face ID scan" : "Scan your face to unlock"}
        onScan={() => (status === "error" ? setStatus("idle") : run("success"))}
        size={140}
        status={status}
      />
      <div className="flex gap-2">
        <button className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted" onClick={() => { clear(); setStatus("idle"); }} type="button">
          Reset
        </button>
        <button className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted" onClick={() => run("error")} type="button">
          Simulate failure
        </button>
      </div>
    </div>
  );
}
`;export{e as default};