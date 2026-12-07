var e=`import { TransformPlusFrame } from "./transform-plus-frame";

export default function Demo() {
  return (
    <div className="text-foreground">
      <TransformPlusFrame width={240} height={150} lineColor="var(--primary)" handleColor="currentColor">
        <div className="size-full bg-gradient-to-br from-amber-200 via-rose-300 to-indigo-400" />
      </TransformPlusFrame>
    </div>
  );
}
`;export{e as default};