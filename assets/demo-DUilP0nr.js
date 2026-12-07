var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Scribble } from "../ll-scribble/ll-scribble"

function Example() {
  return (
    <p>
      The plan is <Scribble>very secret</Scribble> a surprise.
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