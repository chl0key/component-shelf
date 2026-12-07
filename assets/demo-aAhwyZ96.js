var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Input } from "../ll-input/ll-input"
import { Label } from "../ll-label/ll-label"

function Example() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="name" required>Your name</Label>
      <Input id="name" required />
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