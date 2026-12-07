var e=`import { useState } from "react";
import { ThinkingReasoning } from "./aicss-thinking-reasoning";

export default function Demo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex w-full max-w-[360px] flex-col items-start gap-2">
      <ThinkingReasoning key={run} />
      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="rounded-md border border-border bg-background px-2 py-1 text-xs text-muted-foreground hover:text-foreground"
      >
        Replay
      </button>
    </div>
  );
}
`;export{e as default};