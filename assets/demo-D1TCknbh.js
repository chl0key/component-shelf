var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { TearOff, TearOffBody, TearOffStub } from "../ll-tear-off/ll-tear-off"

function Example() {
  return (
    <TearOff onTear={() => console.log("redeemed")}>
      <TearOffBody>Studio night. Friday, doors at 7.</TearOffBody>
      <TearOffStub>10% off your next visit</TearOffStub>
    </TearOff>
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