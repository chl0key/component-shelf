var e=`import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { type ContextSegment, ContextMeter } from "./beui-context-meter";

const LIMIT = 200_000;
const FIXED = { system: 6_200, tools: 14_800, files: 38_500 };
const ROOM = LIMIT - FIXED.system - FIXED.tools - FIXED.files;
// Each demo message adds roughly one long exchange.
const MESSAGE = 18_000;

export default function Demo() {
  const [messages, setMessages] = useState(84_000);
  const [compacting, setCompacting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const segments: ContextSegment[] = [
    { key: "system", label: "System prompt", tokens: FIXED.system },
    { key: "tools", label: "Tools", tokens: FIXED.tools },
    { key: "files", label: "Files", tokens: FIXED.files },
    { key: "messages", label: "Messages", tokens: messages },
  ];

  const compact = () => {
    setCompacting(true);
    clearTimeout(timer.current);
    // Stands in for the model summarizing the conversation.
    timer.current = setTimeout(() => {
      setMessages(9_000);
      setCompacting(false);
    }, 900);
  };

  return (
    <div className="flex min-h-72 items-end gap-2">
      <ContextMeter segments={segments} limit={LIMIT} onCompact={compact} compacting={compacting} />
      <button
        type="button"
        className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-40"
        disabled={messages >= ROOM}
        onClick={() => setMessages((value) => Math.min(value + MESSAGE, ROOM))}
      >
        <Plus className="size-3.5" aria-hidden="true" />
        Add message
      </button>
    </div>
  );
}
`;export{e as default};