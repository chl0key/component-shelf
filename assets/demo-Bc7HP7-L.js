var e=`"use client";

import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GhostCursorOverlay, useGhostCursor } from "./openai-ghost-cursor";

const TASKS = ["Book the venue", "Send invites", "Order the cake"];

export default function Demo() {
  const { cursorState, runEach } = useGhostCursor({ viewportPadding: 0, idleHideMs: 1600 });
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const [done, setDone] = useState<boolean[]>(() => TASKS.map(() => false));
  const [running, setRunning] = useState(false);

  const runAgent = async () => {
    if (running) return;
    setRunning(true);
    const next = done.some(Boolean) ? false : true;
    await runEach(
      TASKS,
      (_, i) => ({ element: refs.current[i] }),
      (_, i) => setDone((prev) => prev.map((v, j) => (j === i ? next : v))),
    );
    setRunning(false);
  };

  return (
    <div className="flex w-[280px] flex-col gap-2">
      <ul className="flex flex-col gap-1.5">
        {TASKS.map((task, i) => (
          <li key={task}>
            <button
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              onClick={() => setDone((prev) => prev.map((v, j) => (j === i ? !v : v)))}
              className="flex w-full items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-left text-sm text-foreground"
            >
              <span
                className={\`grid size-4 place-items-center rounded border text-[10px] \${
                  done[i] ? "border-primary bg-primary text-primary-foreground" : "border-border"
                }\`}
              >
                {done[i] ? "✓" : ""}
              </span>
              <span className={done[i] ? "text-muted-foreground line-through" : ""}>{task}</span>
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={runAgent}
        disabled={running}
        className="self-start rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground disabled:opacity-60"
      >
        {running ? "Agent working…" : "Let the agent do it"}
      </button>
      {typeof document !== "undefined"
        ? createPortal(<GhostCursorOverlay state={cursorState} />, document.body)
        : null}
    </div>
  );
}
`;export{e as default};