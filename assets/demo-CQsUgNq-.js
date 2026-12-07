var e=`import { useState } from "react";
import { ApprovalCard } from "./approval-card";

export default function Demo() {
  const [key, setKey] = useState(0);
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <ApprovalCard
        key={key}
        title="Push to chl0key/ideas?"
        description="Claude wants to push 1 commit to a new branch."
        details={["git push -u origin component-library", "+ 24 files"]}
      />
      <button type="button" onClick={() => setKey((k) => k + 1)} className="text-xs text-muted-foreground hover:text-foreground">
        Reset
      </button>
    </div>
  );
}
`;export{e as default};