var e=`import { useState } from "react";
import { BlobSpeech, JellyBlobMascot, type JellyBlobMood } from "./feral-blob";

const MOODS: JellyBlobMood[] = ["neutral", "happy", "sad", "angry", "sleepy", "love", "wave"];

export default function Demo() {
  const [mood, setMood] = useState<JellyBlobMood>("happy");
  return (
    <div className="flex w-[360px] flex-col items-center gap-3">
      <BlobSpeech mood={mood} />
      <div className="w-[220px]">
        <JellyBlobMascot mood={mood} onOverpoke={() => setMood("angry")} />
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        {MOODS.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMood(m)}
            className={\`rounded-full border border-border px-2.5 py-0.5 text-xs \${m === mood ? "bg-foreground text-background" : "text-foreground hover:bg-muted"}\`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}
`;export{e as default};