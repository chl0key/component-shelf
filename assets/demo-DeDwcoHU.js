var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Stamp } from "../ll-stamp/ll-stamp"

function Example() {
  return <Stamp name="stamp-approved" />
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Example />
    </div>
  )
}
`;export{e as default};