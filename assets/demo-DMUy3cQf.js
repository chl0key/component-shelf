var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import * as React from "react"
import { StickyNote, StickyNoteContent, StickyNoteFooter, StickyNoteTitle } from "../ll-sticky-note/ll-sticky-note"

function Example() {
  const [done, setDone] = React.useState(false)
  return (
    <StickyNote color="pink" curl fastener="pin" done={done} onDoneChange={setDone}>
      <StickyNoteTitle>urgent</StickyNoteTitle>
      <StickyNoteContent>call mum before six</StickyNoteContent>
      <StickyNoteFooter>from Ada</StickyNoteFooter>
    </StickyNote>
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