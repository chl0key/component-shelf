var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Bubble, BubbleContent } from "../ll-bubble/ll-bubble"
import { TypingIndicator } from "../ll-typing-indicator/ll-typing-indicator"

function Example() {
  return (
    <Bubble variant="muted">
      <BubbleContent>
        <TypingIndicator active label="Stubby is typing" />
      </BubbleContent>
    </Bubble>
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