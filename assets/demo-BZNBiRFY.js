var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Label } from "../ll-label/ll-label"
import { NativeSelect, NativeSelectOption } from "../ll-native-select/ll-native-select"

function Example() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="country">Country</Label>
      <NativeSelect id="country" defaultValue="is" className="w-[220px]">
        <NativeSelectOption value="is">Iceland</NativeSelectOption>
        <NativeSelectOption value="pt">Portugal</NativeSelectOption>
      </NativeSelect>
    </div>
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