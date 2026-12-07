var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Reveal } from "../ll-reveal/ll-reveal"

function Example() {
  return (
    <Reveal effect="soak" stagger={0.15}>
      <h2>Three things</h2>
      <p>One.</p>
      <p>Two.</p>
    </Reveal>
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