var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Boil } from "../ll-boil/ll-boil"
import { Doodle } from "../ll-doodle/ll-doodle"

function Example() {
  return (
    <Boil>
      <Doodle name="sun" size={96} />
    </Boil>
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