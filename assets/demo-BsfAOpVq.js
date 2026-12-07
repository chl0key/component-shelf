var e=`import { motion, useTransform } from "motion/react";
import { useState } from "react";
import { type AIState, getAIStateMotion, useSimulatedAmplitude } from "./smooth-ai-core";

// ai-core has no visual of its own: it is the shared state model and amplitude
// hooks that the orb components use. This demo shows the simulated amplitude
// and the motion settings for each state.
const STATES: AIState[] = ["idle", "listening", "thinking", "streaming", "done", "error"];

export default function Demo() {
  const [state, setState] = useState<AIState>("listening");
  const amplitude = useSimulatedAmplitude(state);
  const width = useTransform(amplitude, (v) => \`\${Math.round(v * 100)}%\`);
  const motionInfo = getAIStateMotion(state);
  return (
    <div className="smooth-scope flex w-[320px] flex-col gap-3">
      <div className="flex flex-wrap gap-1.5">
        {STATES.map((s) => (
          <button
            aria-pressed={state === s}
            className="rounded-full border border-border px-2.5 py-1 text-xs capitalize text-foreground hover:bg-muted aria-pressed:bg-foreground aria-pressed:text-background"
            key={s}
            onClick={() => setState(s)}
            type="button"
          >
            {s}
          </button>
        ))}
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
        <motion.div className="h-full rounded-full bg-[var(--color-brand,oklch(0.72_0.2_352.53))]" style={{ width }} />
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        motif {motionInfo.motif} · speed {motionInfo.speed} · intensity {motionInfo.intensity}
      </p>
    </div>
  );
}
`;export{e as default};