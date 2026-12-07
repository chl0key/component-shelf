var e=`import { useRef } from "react";
import ScrollAndSwapText from "./fancy-scroll-and-swap-text";

export default function Demo() {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="h-[200px] w-[360px] overflow-auto rounded-xl border border-border text-foreground">
      <div className="flex h-[200px] items-center justify-center text-sm text-muted-foreground">Scroll down ↓</div>
      <div className="flex h-[260px] items-center justify-center">
        <ScrollAndSwapText containerRef={containerRef} offset={["0 1", "0 0"]} className="text-3xl font-semibold uppercase">
          scroll and swap
        </ScrollAndSwapText>
      </div>
      <div className="h-[120px]" />
    </div>
  );
}
`;export{e as default};