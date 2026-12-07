var e=`import AnimatedPathText from "./fancy-text-along-path";
import { cn } from "@/lib/utils";

const CIRCLE = "M 100 100 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0";

export default function Demo() {
  return (
    <div className="relative h-[200px] w-[200px] text-foreground">
      {[0, 90, 180, 270].map((rotation, i) => (
        <AnimatedPathText
          key={rotation}
          path={CIRCLE}
          pathId={\`fancy-circle-path-\${i}\`}
          svgClassName={cn("absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2", {
            "rotate-0": rotation === 0,
            "rotate-90": rotation === 90,
            "rotate-180": rotation === 180,
            "-rotate-90": rotation === 270,
          })}
          easingFunction={{ calcMode: "spline", keyTimes: "0;1", keySplines: "0.762 0.002 0.253 0.999" }}
          viewBox="0 0 200 200"
          text="loading"
          textClassName="text-[15px] fill-current"
          duration={2.5}
          textAnchor="start"
        />
      ))}
    </div>
  );
}
`;export{e as default};