var e=`"use client";

import { useEffect, useState } from "react";
import { ThinkingOrb } from "./thinking-orb";
import type { OrbState } from "./thinking-orb";

const STATES: OrbState[] = ["working", "searching", "solving", "listening", "connecting", "weaving", "composing", "breathing", "shaping"];

export default function Demo() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % STATES.length), 2800);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="flex flex-col items-center gap-3">
      <ThinkingOrb state={STATES[i]} size={64} theme="auto" />
      <div className="flex items-center gap-3">
        <ThinkingOrb state="working" size={32} theme="auto" />
        <ThinkingOrb state="searching" size={20} theme="auto" />
        <span className="font-mono text-xs text-muted-foreground">{STATES[i]}…</span>
      </div>
    </div>
  );
}
`;export{e as default};