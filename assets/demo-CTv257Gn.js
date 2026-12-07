var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Squiggle } from "../ll-squiggle/ll-squiggle"

function Example() {
  return (
    <div>
      <p>Before.</p>
      <Squiggle kind="loops" tone="blue" className="my-4" />
      <p>After.</p>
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