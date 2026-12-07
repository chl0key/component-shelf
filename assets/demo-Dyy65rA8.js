var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Highlight } from "../ll-highlight/ll-highlight"

function Example() {
  return (
    <p>
      The good bits get <Highlight>a swipe of yellow</Highlight> so I can find them again.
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