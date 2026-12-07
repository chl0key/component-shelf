var e=`"use client";

import { useEffect, useState } from "react";
import { BotAvatar } from "./bot-avatar";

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
  const theme = dark ? "dark" : "light";
  return (
    <div className="flex items-end gap-4">
      <BotAvatar type="clover" state="working" size={72} theme={theme} />
      <BotAvatar type="cat" face="mouth" size={72} theme={theme} />
      <BotAvatar type="ghost" state="sleeping" size={72} theme={theme} />
    </div>
  );
}
`;export{e as default};