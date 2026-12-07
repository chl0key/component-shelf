var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Button } from "../ll-button/ll-button"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "../ll-button-group/ll-button-group"
import { Input } from "../ll-input/ll-input"

function Example() {
  return (
    <div className="flex flex-col gap-4">
      <ButtonGroup aria-label="Range">
        <Button variant="outline">Years</Button>
        <Button variant="outline">Months</Button>
        <Button variant="outline">Days</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="secondary">Copy</Button>
        <ButtonGroupSeparator />
        <Button variant="secondary">Paste</Button>
      </ButtonGroup>
      <ButtonGroup>
        <ButtonGroupText>https://</ButtonGroupText>
        <Input aria-label="Host" placeholder="example.com" />
        <Button>Go</Button>
      </ButtonGroup>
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