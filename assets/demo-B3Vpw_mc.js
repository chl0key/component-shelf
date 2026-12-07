var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Kbd, KbdGroup } from "../ll-kbd/ll-kbd"

function Example() {
  return (
    <div className="flex flex-col items-start gap-3">
      <p>
        Press <Kbd>Esc</Kbd> to close.
      </p>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <span>+</span>
        <Kbd>K</Kbd>
      </KbdGroup>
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