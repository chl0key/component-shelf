var e=`import { useState } from "react";
import { Card } from "./crd-card";

const SAMPLES = ["4242 4242 4242 4242", "5555 5555 5555 4444", "3782 822463 10005"];

export default function Demo() {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <Card number={SAMPLES[i]} name="Chloe Keywell" expiry="09/29" cvc="123" focused={flipped ? "cvc" : null} variant="sunset" tilt className="[--crd-width:240px]" />
      <div className="flex gap-2 text-xs">
        <button type="button" onClick={() => setI((i + 1) % SAMPLES.length)} className="rounded-full border border-border px-3 py-1 text-foreground hover:bg-muted">Next brand</button>
        <button type="button" onClick={() => setFlipped((f) => !f)} className="rounded-full border border-border px-3 py-1 text-foreground hover:bg-muted">Flip</button>
      </div>
    </div>
  );
}
`;export{e as default};