var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import * as React from "react"

import { StickerBoard, addSticker } from "../ll-sticker-board/ll-sticker-board"

function Example() {
  const [items, setItems] = React.useState(() => addSticker([], "rocket", { x: 160, y: 120 }))
  return (
    <>
      <StickerBoard className="h-96" value={items} onValueChange={setItems} />
      <button onClick={() => setItems((all) => addSticker(all, "done"))}>Add</button>
    </>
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