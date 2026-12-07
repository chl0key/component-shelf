var e=`"use client";

import { useEffect, useState } from "react";
import { BorderBeam } from "./border-beam";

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
  return (
    <div className="flex flex-col items-center gap-5">
      <BorderBeam size="md" theme={dark ? "dark" : "light"}>
        <div className="w-64 rounded-2xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
          Ask anything…
        </div>
      </BorderBeam>
      <BorderBeam size="pulse-inner" colorVariant="mono" theme={dark ? "dark" : "light"}>
        <button className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-foreground">
          Generating
        </button>
      </BorderBeam>
    </div>
  );
}
`;export{e as default};