var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Clipboard, ClipboardPaper } from "../ll-clipboard/ll-clipboard"

function Example() {
  return (
    <Clipboard tone="teal" className="w-72">
      <ClipboardPaper aria-label="Sign-in sheet">
        <h3 className="font-script text-3xl font-bold">Visitors</h3>
        <p>Ada, 9:10</p>
        <p>Grace, 9:42</p>
      </ClipboardPaper>
    </Clipboard>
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