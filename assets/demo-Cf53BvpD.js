var e=`import { useState } from "react";
import { HoldToDelete } from "./hold-to-delete";

export default function Demo() {
  const [key, setKey] = useState(0);
  return (
    <div className="flex flex-col items-center gap-2">
      <HoldToDelete key={key} />
      <button type="button" onClick={() => setKey((k) => k + 1)} className="text-xs text-muted-foreground hover:text-foreground">
        Reset
      </button>
    </div>
  );
}
`;export{e as default};