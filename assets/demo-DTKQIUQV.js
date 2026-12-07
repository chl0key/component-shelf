var e=`import { LiquidTooltip } from "./rare-liquid-tooltip";

export default function Demo() {
  return (
    <p className="max-w-[300px] text-center text-sm leading-7 text-muted-foreground">
      Built by{" "}
      <LiquidTooltip text="Design engineer" className="font-semibold text-foreground underline decoration-dotted">
        Chloe
      </LiquidTooltip>{" "}
      with springs, a{" "}
      <LiquidTooltip text="motion/react" placement="bottom" className="font-semibold text-foreground underline decoration-dotted">
        motion library
      </LiquidTooltip>{" "}
      and tea.
    </p>
  );
}
`;export{e as default};