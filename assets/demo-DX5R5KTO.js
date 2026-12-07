var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Icon } from "../ll-icon/ll-icon"
import { ToggleGroup, ToggleGroupItem } from "../ll-toggle-group/ll-toggle-group"

function Example() {
  return (
    <ToggleGroup type="single" variant="outline" defaultValue="list" aria-label="View">
      <ToggleGroupItem value="list" aria-label="List">
        <Icon name="list" />
      </ToggleGroupItem>
      <ToggleGroupItem value="grid" aria-label="Grid">
        <Icon name="layout-grid" />
      </ToggleGroupItem>
      <ToggleGroupItem value="menu" aria-label="Compact">
        <Icon name="menu" />
      </ToggleGroupItem>
    </ToggleGroup>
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