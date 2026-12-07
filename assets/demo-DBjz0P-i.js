var e=`import { useState } from "react";
import { StreamingText } from "./streaming-text";

const SAMPLE =
  "I checked all 126 GitHub saves in your radar. Most are Claude Code skills, then dev tools, then curated lists.";

export default function Demo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex max-w-sm flex-col items-start gap-3">
      <StreamingText key={run} text={SAMPLE} className="text-sm" />
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground"
      >
        Replay
      </button>
    </div>
  );
}
`;export{e as default};