var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "../ll-index-card/ll-index-card"

function Example() {
  return (
    <IndexCard hole flag="tomato" stack={2} className="w-80">
      <IndexCardHeader><IndexCardTitle>Sources</IndexCardTitle></IndexCardHeader>
      <IndexCardContent>sketchbook, dip pen, ink</IndexCardContent>
      <IndexCardFooter><span>filed under P</span><span>12</span></IndexCardFooter>
    </IndexCard>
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