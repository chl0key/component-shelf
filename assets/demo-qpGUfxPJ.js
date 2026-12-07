var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Bracket } from "../ll-bracket/ll-bracket"

function Example() {
  return (
    <Bracket kind="curly" tone="blue">
      <p>These two paragraphs are one idea.</p>
      <p>The bracket says so.</p>
    </Bracket>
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