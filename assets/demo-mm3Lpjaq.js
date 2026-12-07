var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Icon } from "../ll-icon/ll-icon"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ll-input-group/ll-input-group"

function Example() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupAddon>
        <Icon name="search" />
      </InputGroupAddon>
      <InputGroupInput placeholder="Search the notebook" aria-label="Search" />
      <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
    </InputGroup>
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