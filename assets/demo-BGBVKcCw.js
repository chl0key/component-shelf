var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "../ll-message-scroller/ll-message-scroller"

const MESSAGES = Array.from({ length: 14 }, (_, i) => ({
  id: String(i),
  mine: i % 3 === 2,
  text: i % 3 === 2 ? \`Me: note number \${i + 1}\` : \`Stubby: here is line \${i + 1} of the story.\`,
}))

function Example() {
  return (
    <MessageScrollerProvider autoScroll>
      <MessageScroller className="h-64 w-80">
        <MessageScrollerViewport>
          <MessageScrollerContent>
            {MESSAGES.map((m) => (
              <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={m.mine}>
                {m.text}
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  )
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Example />
    </div>
  )
}
`;export{e as default};