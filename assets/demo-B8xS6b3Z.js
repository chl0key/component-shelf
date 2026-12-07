var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import * as React from "react"
import { Icon } from "../ll-icon/ll-icon"
import {
  PromptInput,
  PromptInputBody,
  PromptInputButton,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "../ll-prompt-input/ll-prompt-input"

function Example() {
  const [status, setStatus] = React.useState<"ready" | "streaming">("ready")
  return (
    <div className="w-96">
      <PromptInput
        status={status}
        onSubmit={() => {
          setStatus("streaming")
          window.setTimeout(() => setStatus("ready"), 1500)
        }}
        onStop={() => setStatus("ready")}
      >
        <PromptInputBody>
          <PromptInputTextarea aria-label="Message" placeholder="Write a note..." />
        </PromptInputBody>
        <PromptInputFooter>
          <PromptInputTools>
            <PromptInputButton size="icon-sm" aria-label="Attach a file"><Icon name="paperclip" /></PromptInputButton>
          </PromptInputTools>
          <PromptInputSubmit />
        </PromptInputFooter>
      </PromptInput>
    </div>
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