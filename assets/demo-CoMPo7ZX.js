var e=`"use client";

import { useEffect, useRef, useState } from "react";
import { VoiceBeam } from "./voice-beam";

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
  const start = useRef(typeof performance !== "undefined" ? performance.now() : 0);
  // A fake voice: a few overlapping waves stand in for a microphone level.
  const level = () => {
    const t = (performance.now() - start.current) / 1000;
    const v = 0.35 + 0.25 * Math.sin(t * 5.1) + 0.2 * Math.sin(t * 8.3 + 1) + 0.15 * Math.sin(t * 1.7);
    return Math.max(0, Math.min(1, v));
  };
  return (
    <VoiceBeam level={level} theme={dark ? "dark" : "light"}>
      <div className="flex w-80 items-center gap-2 rounded-[20px] border border-border bg-card px-4 py-3.5 text-sm text-muted-foreground">
        <span className="size-2 rounded-full bg-primary" />
        Listening…
      </div>
    </VoiceBeam>
  );
}
`;export{e as default};