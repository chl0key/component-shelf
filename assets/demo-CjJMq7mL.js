var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Asterisk } from "../ll-asterisk/ll-asterisk"

function Example() {
  return (
    <p>
      Free shipping<Asterisk label="footnote 1" href="#fn1" />
    </p>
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