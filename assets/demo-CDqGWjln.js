var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import * as React from "react"
import { Stepper } from "../ll-stepper/ll-stepper"

function Example() {
  const [qty, setQty] = React.useState<number | undefined>(1)
  return <Stepper aria-label="Quantity" value={qty} onValueChange={setQty} min={1} max={10} name="qty" />
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Example />
    </div>
  )
}
`;export{e as default};