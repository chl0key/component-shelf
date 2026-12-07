var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Paper } from "../ll-paper/ll-paper"

function Note() {
  return (
    <Paper stock="index-card" tape="both" className="w-72 p-6">
      <h3 className="font-script text-2xl font-bold">Buy more ink</h3>
      <p>Black, blue, and one red for corrections.</p>
    </Paper>
  )
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Note />
    </div>
  )
}
`;export{e as default};