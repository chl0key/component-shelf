var e=`import { useState } from "react";
import { AiBotAvatar, AI_BOT_EMOTIONS, type AiBotEmotion } from "./aicss-ai-bot-avatar";

export default function Demo() {
  const [emotion, setEmotion] = useState<AiBotEmotion>("happy");
  return (
    <div className="flex flex-col items-center gap-4">
      <AiBotAvatar size={96} emotion={emotion} lookAround hoverGiggle />
      <div className="flex max-w-[300px] flex-wrap justify-center gap-1">
        {AI_BOT_EMOTIONS.map((e) => (
          <button
            key={e}
            type="button"
            onClick={() => setEmotion(e)}
            aria-pressed={e === emotion}
            className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] text-muted-foreground hover:text-foreground aria-pressed:text-foreground"
          >
            {e}
          </button>
        ))}
      </div>
    </div>
  );
}
`;export{e as default};