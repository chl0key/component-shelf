var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Seal } from "../ll-seal/ll-seal"

function Example() {
  return (
    <p className="flex items-center gap-1.5">
      Maya Chen <Seal mark="check" tone="sky" size={20} label="Verified" shadow={false} />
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