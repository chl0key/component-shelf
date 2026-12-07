var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { StickerSheet, StickerSheetItem } from "../ll-sticker-sheet/ll-sticker-sheet"

function Example() {
  return (
    <StickerSheet title="Rewards" onPeel={({ name }) => console.log(name)}>
      <StickerSheetItem name="rocket" />
      <StickerSheetItem name="first-place" />
      <StickerSheetItem name="a-plus" />
    </StickerSheet>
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