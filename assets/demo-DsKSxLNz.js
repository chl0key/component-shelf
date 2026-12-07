var e=`import { useState } from "react";
import { NotificationStack, type StackNotification } from "./notification-stack";

const SEED: StackNotification[] = [
  { id: "1", title: "Radar ingest finished", body: "32 new saves, 4 need you" },
  { id: "2", title: "Closet PR #23 is green", body: "Waiting on your review" },
  { id: "3", title: "Daily brief is ready", body: "7 items worth reading" },
];

export default function Demo() {
  const [items, setItems] = useState(SEED);
  const [n, setN] = useState(4);
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <NotificationStack items={items} onDismiss={(id) => setItems((xs) => xs.filter((x) => x.id !== id))} />
      <button
        type="button"
        onClick={() => {
          setItems((xs) => [{ id: String(n), title: \`New save #\${n}\`, body: "Added to AI Radar v2" }, ...xs]);
          setN((k) => k + 1);
        }}
        className="mt-auto text-xs text-muted-foreground hover:text-foreground"
      >
        Add one · hover to expand
      </button>
    </div>
  );
}
`;export{e as default};