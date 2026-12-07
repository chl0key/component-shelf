var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Handwritten } from "../ll-handwritten/ll-handwritten"

function Example() {
  return (
    <Handwritten as="p" className="font-script text-2xl">
      ask sam about the pond, and bring the big umbrella!
    </Handwritten>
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