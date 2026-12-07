var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { ConfettiTrigger, confetti } from "../ll-confetti/ll-confetti"
import { Button } from "../ll-button/ll-button"

function Example() {
  return (
    <ConfettiTrigger asChild>
      <Button>Celebrate</Button>
    </ConfettiTrigger>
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