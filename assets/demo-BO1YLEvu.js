var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { StampButton, StampSurface } from "../ll-stamp-button/ll-stamp-button"

function Example() {
  return (
    <StampSurface className="relative w-96 p-6">
      <h3>Invoice 2026-031</h3>
      <StampButton stamp="stamp-approved" onStamp={() => console.log("approved")}>
        Approve
      </StampButton>
    </StampSurface>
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