var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { PeelCorner, PeelCornerPage, PeelCornerUnder } from "../ll-peel-corner/ll-peel-corner"

function Example() {
  return (
    <PeelCorner>
      <PeelCornerPage>Spring sale. Peek under the corner for a code.</PeelCornerPage>
      <PeelCornerUnder>SAVE10</PeelCornerUnder>
    </PeelCorner>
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