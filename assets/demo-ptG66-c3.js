var e=`import { ClickSpark } from "./click-spark";

export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <ClickSpark sparkCount={10} sparkRadius={22} />
      <p className="text-sm font-medium text-foreground">Click anywhere on the page</p>
      <p className="text-xs text-muted-foreground">Sparks burst from the spot while this card is on screen.</p>
    </div>
  );
}
`;export{e as default};