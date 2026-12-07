var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Progress } from "../ll-progress/ll-progress"

function Example() {
  return <Progress value={66} className="w-[60%]" aria-label="Chapter progress" />
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Example />
    </div>
  )
}
`;export{e as default};