var e=`import { MessageScroller } from "./beui-message-scroller";

const messages = [
  { id: "q1", from: "user", content: "What should the first release include?" },
  { id: "a1", from: "assistant", content: "Start with the smallest workflow that still feels complete." },
  { id: "q2", from: "user", content: "Include streaming and recovery states too." },
  { id: "a2", from: "assistant", content: "Yes. Those states make the first version feel dependable." },
  { id: "q3", from: "user", content: "And the empty state?" },
  { id: "a3", from: "assistant", content: "Give it one clear first action, nothing more." },
];

// Plain bubbles stand in for beUI's Message components (separate items); the data-slot and
// data-from attributes are what the navigation rail looks for.
export default function Demo() {
  return (
    <MessageScroller navigation="rail" className="h-[280px] w-[340px]" viewportClassName="px-4 py-5" contentClassName="min-h-full">
      <div className="flex flex-col gap-3">
        {messages.map((m) => (
          <div
            key={m.id}
            id={m.id}
            data-slot="message"
            data-from={m.from}
            className={
              m.from === "user"
                ? "ml-auto max-w-[80%] rounded-2xl bg-foreground px-3 py-2 text-sm text-background"
                : "mr-auto max-w-[80%] rounded-2xl bg-muted px-3 py-2 text-sm text-foreground"
            }
          >
            {m.content}
          </div>
        ))}
      </div>
    </MessageScroller>
  );
}
`;export{e as default};