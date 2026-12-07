var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Sketchpad } from "../ll-sketchpad/ll-sketchpad"

function Example() {
  return <Sketchpad className="max-w-2xl" onValueChange={(strokes) => console.log(JSON.stringify(strokes))} />
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Example />
    </div>
  )
}
`;export{e as default};