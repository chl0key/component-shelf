var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Paper } from "../ll-paper/ll-paper"
import { Tape } from "../ll-tape/ll-tape"

function Example() {
  return (
    <Paper className="relative w-64 p-6">
      <Tape kind="washi-dots" className="absolute -top-3 left-6" />
      A note held down with a strip of washi tape.
    </Paper>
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