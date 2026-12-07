var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Marquee, MarqueeItem } from "../ll-marquee/ll-marquee"

function Example() {
  return (
    <Marquee label="Shop news">
      <MarqueeItem>Fresh bread at seven</MarqueeItem>
      <MarqueeItem>Open late on Fridays</MarqueeItem>
    </Marquee>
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