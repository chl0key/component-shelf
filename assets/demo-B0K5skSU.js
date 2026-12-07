var e=`import { useState } from "react";
import AuroraCurtain from "./smooth-aurora-curtain";

export default function Demo() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="smooth-scope flex w-[340px] flex-col items-center gap-3">
      <AuroraCurtain
        bands={4}
        blur={0.34}
        className="aspect-[16/10] w-full rounded-xl bg-neutral-900 [&_canvas]:brightness-150"
        colors={["#22c55e", "#3b82f6", "#ec4899"]}
        paused={paused}
        speed={2.2}
      />
      <button className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted" onClick={() => setPaused((v) => !v)} type="button">
        {paused ? "Resume" : "Pause"}
      </button>
    </div>
  );
}
`;export{e as default};