var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { FlipCard, FlipCardBack, FlipCardFront } from "../ll-flip-card/ll-flip-card"

function Example() {
  return (
    <FlipCard label="Show the answer">
      <FlipCardFront>le chat</FlipCardFront>
      <FlipCardBack>the cat</FlipCardBack>
    </FlipCard>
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