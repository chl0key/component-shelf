var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Bubble, BubbleContent } from "../ll-bubble/ll-bubble"
import { Message, MessageContent, MessageFooter, MessageHeader, MessageText } from "../ll-message/ll-message"

function Example() {
  return (
    <Message className="w-80">
      <MessageContent>
        <MessageHeader>Stubby</MessageHeader>
        <Bubble variant="muted">
          <BubbleContent>
            <MessageText streaming={false}>I drew three boxes and a squiggle for you.</MessageText>
          </BubbleContent>
        </Bubble>
        <MessageFooter>9:41</MessageFooter>
      </MessageContent>
    </Message>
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