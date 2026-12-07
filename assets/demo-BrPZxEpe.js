var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Badge } from "../ll-badge/ll-badge"
import { Icon } from "../ll-icon/ll-icon"

function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>New</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="destructive">Overdue</Badge>
      <Badge variant="outline">v2.4</Badge>
      <Badge variant="secondary">
        <Icon name="badge-check" />
        Verified
      </Badge>
      <Badge tally count={7} variant="outline" />
      <Badge asChild variant="link">
        <a href="#">Changelog</a>
      </Badge>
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