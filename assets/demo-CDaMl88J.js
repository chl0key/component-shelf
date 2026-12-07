var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Label } from "../ll-label/ll-label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ll-select/ll-select"

function Example() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="pen">Pen</Label>
      <Select defaultValue="felt">
        <SelectTrigger id="pen" className="w-[190px]">
          <SelectValue placeholder="Pick a pen" />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectItem value="felt">Felt tip</SelectItem>
          <SelectItem value="pencil">Pencil</SelectItem>
          <SelectItem value="marker">Marker</SelectItem>
        </SelectContent>
      </Select>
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