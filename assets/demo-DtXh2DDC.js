var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Lettering } from "../ll-lettering/ll-lettering"

function Example() {
  return (
    <Lettering as="h1" size="xl" tone="teal">
      Paper Club
    </Lettering>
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