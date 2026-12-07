var e=`import { useState } from "react";
import { StreamingText } from "./aicss-streaming-text";

const TEXT =
  "Sure. I pinned the verify call to HS256, added issuer and audience checks, and wrote a regression test that rejects unsigned and expired tokens.";

export default function Demo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex w-full max-w-[340px] flex-col items-start gap-3">
      <StreamingText key={run} text={TEXT} />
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