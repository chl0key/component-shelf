var e=`import { useEffect, useRef } from "react";
import ScrambleIn, { type ScrambleInHandle } from "./fancy-scramble-in";

const TITLES = ["1. One More Time - 5:20", "2. Aerodynamic - 3:27", "3. Digital Love - 4:58", "4. Harder, Better, Faster - 3:45", "5. Crescendolls - 3:31", "6. Nightvision - 1:44"];

export default function Demo() {
  const refs = useRef<(ScrambleInHandle | null)[]>([]);
  useEffect(() => {
    const timers = TITLES.map((_, i) => setTimeout(() => refs.current[i]?.start(), i * 80));
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <div className="flex flex-col items-start font-mono text-sm text-foreground">
      {TITLES.map((t, i) => (
        <ScrambleIn key={t} ref={(el) => { refs.current[i] = el; }} text={t} scrambleSpeed={25} scrambledLetterCount={5} autoStart={false} />
      ))}
    </div>
  );
}
`;export{e as default};