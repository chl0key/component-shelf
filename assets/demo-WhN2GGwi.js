var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Circled } from "../ll-circled/ll-circled"

function Example() {
  return (
    <p>
      Please reply by <Circled tone="red">Friday</Circled>.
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