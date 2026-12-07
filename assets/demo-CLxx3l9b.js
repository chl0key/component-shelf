var e=`import { useState } from "react";
import { Tip } from "./feral-liquid-tip";

// The panel is 393 x 236 (an iPhone width); scale it to fit the card.
const SCALE = 0.85;

export default function Demo() {
  const [paid, setPaid] = useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="overflow-hidden rounded-2xl bg-white" style={{ width: 393 * SCALE, height: 236 * SCALE }}>
        <div style={{ width: 393, transform: \`scale(\${SCALE})\`, transformOrigin: "top left" }}>
          <Tip subtotal={24.8} onPay={({ total }) => setPaid(\`Paid \${total.toFixed(2)}\`)} />
        </div>
      </div>
      <p className="text-xs text-muted-foreground">{paid ?? "Tap Add tip, pick one, then Pay."}</p>
    </div>
  );
}
`;export{e as default};