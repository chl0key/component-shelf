var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/streaming-text-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { StreamingText } from "./interior-streaming-text";

const ANSWER =
  "The invoice failed because the card on file expired on the third, so the retry schedule kept charging a dead account.\\n\\nI paused it. Update the card and the charge re-runs tonight.";

export default function Demo() {
  return (
    <div className="mx-auto w-full max-w-[440px]">
      <StreamingText text={ANSWER} tokensPerSecond={9} />
    </div>
  );
}
`;export{e as default};