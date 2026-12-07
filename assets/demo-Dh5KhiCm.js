var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Label } from "../ll-label/ll-label"
import { Slider } from "../ll-slider/ll-slider"

function Example() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Label id="pressure-label">Pencil pressure</Label>
      <Slider defaultValue={[60]} max={100} step={1} aria-labelledby="pressure-label" />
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