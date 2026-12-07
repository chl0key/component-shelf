var e=`import { useState } from "react";
import RollingText from "./smooth-rolling-text";

export default function Demo() {
  const [run, setRun] = useState(0);
  return (
    <div className="smooth-scope flex flex-col items-center gap-4">
      <RollingText className="text-5xl font-semibold tracking-tight text-foreground" key={run} rampLength={6} text="Fieldwork" />
      <button className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted" onClick={() => setRun((n) => n + 1)} type="button">
        Replay
      </button>
    </div>
  );
}
`;export{e as default};