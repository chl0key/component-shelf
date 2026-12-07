var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Icon, type IconName } from "../ll-icon/ll-icon"
import { icons } from "../ll-lib/ink/art/icons"

const NAMES = Object.keys(icons) as IconName[]

function Example() {
  return (
    <div className="flex w-[360px] flex-col gap-3">
      <button className="inline-flex items-center gap-2 self-start">
        <Icon name="trash" />
        Delete
      </button>
      <p className="text-sm">All {NAMES.length} drawn icons:</p>
      <div className="grid max-h-56 grid-cols-8 gap-2 overflow-auto">
        {NAMES.map((n) => (
          <span key={n} title={n} className="grid place-items-center p-1">
            <Icon name={n} label={n} />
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