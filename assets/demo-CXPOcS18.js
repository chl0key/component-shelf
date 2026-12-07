var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { ScrollArea } from "../ll-scroll-area/ll-scroll-area"

const TAGS = Array.from({ length: 30 }, (_, i) => \`v1.\${30 - i}.0\`)

function Example() {
  return (
    <ScrollArea className="h-56 w-48" bleed>
      <div className="p-4">
        <h4 className="mb-3 font-bold">Tags</h4>
        {TAGS.map((t) => (
          <p key={t} className="text-sm">{t}</p>
        ))}
      </div>
    </ScrollArea>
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