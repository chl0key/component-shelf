var e=`import { useState, type CSSProperties } from "react";
import { PullCord } from "./feral-pullcord";

export default function Demo() {
  const [on, setOn] = useState(false);
  return (
    <div
      className="relative h-[300px] w-[320px] overflow-hidden rounded-xl border border-border transition-colors duration-300"
      style={
        {
          background: on ? "#fff7d6" : "#1c1c22",
          "--pullcord-right": "128px",
          "--pullcord-ink": on ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,0.35)",
        } as CSSProperties
      }
    >
      <p className="absolute bottom-4 left-0 right-0 text-center text-xs" style={{ color: on ? "#5b4a12" : "#a1a1aa" }}>
        {on ? "Lights on. Pull again." : "Pull the cord (or click it)."}
      </p>
      <PullCord position="absolute" onPull={() => setOn((v) => !v)} pulled={on} ariaLabel="Toggle the light" />
    </div>
  );
}
`;export{e as default};