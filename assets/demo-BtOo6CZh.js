var e=`import { useState } from "react";
import RansomNote from "./smooth-ransom-note";

export default function Demo() {
  const [seed, setSeed] = useState(1);
  return (
    <div className="smooth-scope flex flex-col items-center gap-4 text-center">
      <RansomNote animate="assemble" className="text-3xl" key={seed} seed={seed} stagger={0.04} text="CUT AND PASTE" />
      <button className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted" onClick={() => setSeed((n) => n + 1)} type="button">
        Shuffle letters
      </button>
    </div>
  );
}
`;export{e as default};