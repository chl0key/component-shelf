var e=`import { useState } from "react";
import { SECURE_INPUT_LABELS, SECURE_INPUT_PRESETS, SecureInput, type SecureInputPreset } from "./aicss-secure-input";

export default function Demo() {
  const [preset, setPreset] = useState<SecureInputPreset>("login");
  return (
    <div className="flex w-full max-w-[360px] flex-col items-center gap-3">
      <div className="flex gap-1">
        {SECURE_INPUT_PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPreset(p)}
            aria-pressed={preset === p}
            className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground aria-pressed:bg-foreground aria-pressed:text-background"
          >
            {SECURE_INPUT_LABELS[p]}
          </button>
        ))}
      </div>
      <SecureInput key={preset} preset={preset} />
    </div>
  );
}
`;export{e as default};