var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Annotate } from "../ll-annotate/ll-annotate"

function Example() {
  return (
    <p>
      Read <Annotate type="circle" color="red" animate>this</Annotate> twice, and{" "}
      <Annotate type="highlight" animate>underline nothing</Annotate>.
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