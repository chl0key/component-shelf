var e=`import { useState } from "react";
import { TextMorph } from "./beui-text-morph";

export default function Demo() {
  const [saved, setSaved] = useState(false);

  return (
    <button type="button" onClick={() => setSaved((value) => !value)} className="text-sm font-medium">
      <TextMorph>{saved ? "Saved" : "Save changes"}</TextMorph>
    </button>
  );
}
`;export{e as default};