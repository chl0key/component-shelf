var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Corkboard, CorkboardNote } from "../ll-corkboard/ll-corkboard"

function Example() {
  return (
    <Corkboard className="h-96" onValueChange={(positions) => console.log(positions)}>
      <CorkboardNote id="mum" x={24} y={28}>Call mum</CorkboardNote>
      <CorkboardNote id="ink" x={220} y={90} stock="sticky-pink" pinned={false}>Buy ink</CorkboardNote>
    </Corkboard>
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