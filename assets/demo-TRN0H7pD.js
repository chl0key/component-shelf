var e=`import { useRef } from "react";
import TextCursorProximity from "./fancy-text-cursor-proximity";

export default function Demo() {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="flex h-[200px] w-[360px] flex-col items-center justify-center text-foreground">
      {["DIGITAL", "WORKSHOP"].map((word) => (
        <TextCursorProximity
          key={word}
          className="text-5xl font-bold leading-none"
          styles={{ transform: { from: "scale(1)", to: "scale(1.45)" }, filter: { from: "blur(0px)", to: "blur(1px)" } }}
          falloff="gaussian"
          radius={90}
          containerRef={containerRef}
        >
          {word}
        </TextCursorProximity>
      ))}
    </div>
  );
}
`;export{e as default};