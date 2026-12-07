var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Button } from "../ll-button/ll-button"
import { StickerPicker, StickerPickerContent, StickerPickerTrigger } from "../ll-sticker-picker/ll-sticker-picker"

function Example() {
  return (
    <StickerPicker onSelect={(sticker) => console.log(sticker.name)}>
      <StickerPickerTrigger asChild>
        <Button variant="outline">Add sticker</Button>
      </StickerPickerTrigger>
      <StickerPickerContent />
    </StickerPicker>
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