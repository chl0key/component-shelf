var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "../ll-bubble/ll-bubble"

function Example() {
  return (
    <BubbleGroup>
      <Bubble variant="muted">
        <BubbleContent>Can you add tags to my notes?</BubbleContent>
      </Bubble>
      <Bubble variant="default" align="end">
        <BubbleContent>Yes, small ones.</BubbleContent>
        <BubbleReactions>+1</BubbleReactions>
      </Bubble>
    </BubbleGroup>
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