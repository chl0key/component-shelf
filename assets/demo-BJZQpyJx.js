var e=`import { useRef, useState } from "react";
import KineticTypeScroll from "./smooth-kinetic-type-scroll";

const WORDS = ["Design", "moves", "with", "intent", "and", "breathes", "on", "scroll"];

export default function Demo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  return (
    <div className="smooth-scope flex w-[340px] flex-col items-center gap-3">
      <div className="relative w-full overflow-hidden rounded-2xl border border-foreground/10 bg-background">
        <div className="relative h-64 overflow-y-auto overscroll-contain" ref={containerRef}>
          <p className="px-4 pt-3 text-xs text-muted-foreground">Scroll inside this box</p>
          <div className="flex h-40 items-center justify-center px-5">
            <KineticTypeScroll
              className="text-4xl font-semibold leading-[1.15] tracking-tight text-foreground"
              container={containerRef}
              dimRange={[0.4, 1]}
              key={run}
              liftRange={[0, -14]}
              scaleRange={[0.92, 1.16]}
              trackingRange={[-1, 3]}
              weightRange={[400, 900]}
              words={WORDS}
            />
          </div>
          <div className="h-[300px]" />
        </div>
      </div>
      <button className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted" onClick={() => { containerRef.current?.scrollTo({ top: 0 }); setRun((n) => n + 1); }} type="button">
        Reset scroll
      </button>
    </div>
  );
}
`;export{e as default};