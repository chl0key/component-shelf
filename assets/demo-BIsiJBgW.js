var e=`"use client";

import { useEffect, useState } from "react";
import { VoiceLauncher, type LauncherVisualState } from "./openai-voice-launcher";

const ALL: LauncherVisualState[] = ["idle", "connecting", "live", "listening", "busy", "error"];

// A fake session so the pill can be clicked without any API key or network.
const NEXT: Partial<Record<LauncherVisualState, { to: LauncherVisualState; after: number }>> = {
  connecting: { to: "live", after: 1200 },
  listening: { to: "busy", after: 1800 },
  busy: { to: "live", after: 1500 },
};

export default function Demo() {
  const [state, setState] = useState<LauncherVisualState>("idle");

  useEffect(() => {
    const step = NEXT[state];
    if (!step) return;
    const id = setTimeout(() => setState(step.to), step.after);
    return () => clearTimeout(id);
  }, [state]);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-center gap-3">
        <VoiceLauncher
          id="voice-demo"
          state={state}
          onAction={() =>
            setState((s) => (s === "idle" || s === "error" ? "connecting" : s === "live" ? "listening" : "idle"))
          }
        />
        <span className="w-20 text-xs text-muted-foreground capitalize">{state}</span>
      </div>
      <div className="flex gap-2">
        {ALL.map((s) => (
          <VoiceLauncher key={s} id={\`voice-demo-\${s}\`} state={s} showHandle={false} statusText={s} />
        ))}
      </div>
    </div>
  );
}
`;export{e as default};