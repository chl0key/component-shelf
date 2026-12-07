var e=`import { useState } from "react";
import { VaporSmokeText } from "./rare-vapor-smoke-text";

export default function Demo() {
  const [shown, setShown] = useState(true);
  return (
    <div className="flex flex-col items-center gap-4">
      <VaporSmokeText text="Into thin air" trigger={shown} className="text-4xl text-foreground" />
      <button
        type="button"
        onClick={() => setShown((s) => !s)}
        className="rounded-md border border-border bg-background px-2 py-1 text-xs text-muted-foreground hover:text-foreground"
      >
        {shown ? "Vanish" : "Reappear"}
      </button>
    </div>
  );
}
`;export{e as default};