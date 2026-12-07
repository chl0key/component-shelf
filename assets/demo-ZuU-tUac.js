var e=`"use client";

import { useEffect, useRef, useState } from "react";
import { VoiceRing, useMicrophone } from "./voice-ring";

function useShelfDark() {
  const read = () => {
    if (typeof document === "undefined") return true;
    const t = document.documentElement.getAttribute("data-theme");
    if (t === "dark") return true;
    if (t === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  };
  const [dark, setDark] = useState(read);
  useEffect(() => {
    const update = () => setDark(read());
    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", update);
    return () => {
      mo.disconnect();
      mq.removeEventListener("change", update);
    };
  }, []);
  return dark;
}

export default function Demo() {
  const dark = useShelfDark();
  const mic = useMicrophone();
  const start = useRef(typeof performance !== "undefined" ? performance.now() : 0);
  // A fake voice until the microphone is switched on.
  const level = () => {
    const t = (performance.now() - start.current) / 1000;
    const v = 0.35 + 0.25 * Math.sin(t * 5.1) + 0.2 * Math.sin(t * 8.3 + 1) + 0.15 * Math.sin(t * 1.7);
    return Math.max(0, Math.min(1, v));
  };
  const live = mic.stream !== null;
  return (
    <div className="flex flex-col items-center gap-3">
      <VoiceRing
        size={200}
        state={live ? "listening" : "speaking"}
        theme={dark ? "dark" : "light"}
        hoverBend
        {...(live ? { stream: mic.stream } : { level })}
      />
      <button
        type="button"
        onClick={() => (live ? mic.stop() : void mic.start())}
        className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground"
      >
        {live ? "Stop microphone" : "Use my microphone"}
      </button>
    </div>
  );
}
`;export{e as default};