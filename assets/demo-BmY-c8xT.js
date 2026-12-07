var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Button } from "../ll-button/ll-button"
import { Icon } from "../ll-icon/ll-icon"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "../ll-item/ll-item"

function Example() {
  return (
    <ItemGroup ruled className="max-w-md">
      <Item>
        <ItemMedia variant="icon">
          <Icon name="bell" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Notifications</ItemTitle>
          <ItemDescription>Choose what lands in your inbox.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">Edit</Button>
        </ItemActions>
      </Item>
      <Item asChild>
        <a href="#">
          <ItemContent>
            <ItemTitle>All pages</ItemTitle>
          </ItemContent>
        </a>
      </Item>
    </ItemGroup>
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