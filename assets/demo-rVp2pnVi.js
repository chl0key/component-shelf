var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Underline } from "../ll-underline/ll-underline"

function Example() {
  return (
    <p>
      Read <Underline tone="blue" kind="wavy">the small print</Underline> first.
    </p>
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