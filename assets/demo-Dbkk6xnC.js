var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Tally } from "../ll-tally/ll-tally"

function Example() {
  return (
    <p>
      Votes for tea: <Tally count={12} label="12 votes for tea" />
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