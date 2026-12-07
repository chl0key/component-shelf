var e=`import { QrCode } from "lucide-react";
import { useState } from "react";
import { AnimatedQrCode, type QrCodeVariant } from "./beui-qr-code";

const VARIANTS: { value: QrCodeVariant; label: string }[] = [
  { value: "swarm", label: "Swarm" },
  { value: "ripple", label: "Ripple" },
  { value: "scan", label: "Scan" },
  { value: "smoke", label: "Smoke" },
];

export default function Demo() {
  const [variant, setVariant] = useState<QrCodeVariant>("swarm");
  const [shown, setShown] = useState(false);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex gap-1 rounded-full border border-border p-1" role="group" aria-label="Arrival style">
        {VARIANTS.map((v) => (
          <button
            key={v.value}
            type="button"
            aria-pressed={variant === v.value}
            onClick={() => setVariant(v.value)}
            className={\`rounded-full px-3 py-1 text-xs \${variant === v.value ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}\`}
          >
            {v.label}
          </button>
        ))}
      </div>
      {/* The code is drawn locally from this text; nothing is fetched. */}
      <AnimatedQrCode value="https://example.com" shown={shown} variant={variant} />
      <button
        type="button"
        onClick={() => setShown((s) => !s)}
        aria-pressed={shown}
        className="inline-flex h-8 items-center gap-2 rounded-full bg-foreground px-4 text-xs font-medium text-background press"
      >
        <QrCode className="size-4" aria-hidden />
        {shown ? "Hide code" : "Show code"}
      </button>
    </div>
  );
}
`;export{e as default};