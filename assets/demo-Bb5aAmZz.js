var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Callout } from "../ll-callout/ll-callout"

function Example() {
  return (
    <p className="pe-56">
      The good bits get a swipe of yellow.
      <Callout className="float-end clear-end -me-56 w-48">the best line</Callout>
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