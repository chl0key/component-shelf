var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Toggle } from "../ll-toggle/ll-toggle"
import { Icon } from "../ll-icon/ll-icon"

function Example() {
  return (
    <div className="flex items-center gap-3">
      <Toggle aria-label="Toggle visibility">
        <Icon name="eye" />
      </Toggle>
      <Toggle variant="outline" defaultPressed>
        <Icon name="bell" />
        Follow
      </Toggle>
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