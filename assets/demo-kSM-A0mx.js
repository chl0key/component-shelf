var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Ribbon } from "../ll-ribbon/ll-ribbon"

function Example() {
  return (
    <>
      <Ribbon size="lg">New arrivals</Ribbon>
      <Ribbon asChild variant="flag" tone="lemon">
        <a href="#">Sale ends Friday</a>
      </Ribbon>
    </>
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