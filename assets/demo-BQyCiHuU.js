var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Doodle, type DoodleName } from "../ll-doodle/ll-doodle"
import { doodles } from "../ll-lib/ink/art/doodles"

const NAMES = Object.keys(doodles) as DoodleName[]

function Example() {
  return (
    <div className="flex w-[360px] flex-col gap-3">
      <Doodle name="sun" size={96} />
      <p className="text-sm">All {NAMES.length} doodles:</p>
      <div className="grid max-h-56 grid-cols-6 gap-2 overflow-auto">
        {NAMES.map((n) => (
          <span key={n} title={n} className="grid place-items-center">
            <Doodle name={n} size={44} />
          </span>
        ))}
      </div>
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