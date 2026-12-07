var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import * as React from "react"
import { DatePicker } from "../ll-date-picker/ll-date-picker"
import { Label } from "../ll-label/ll-label"

function Example() {
  const [date, setDate] = React.useState<Date | undefined>()
  return (
    <div className="grid w-64 gap-2">
      <Label htmlFor="due">Due date</Label>
      <DatePicker id="due" value={date} onValueChange={setDate} />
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