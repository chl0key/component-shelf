var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { CodeBlock } from "../ll-code-block/ll-code-block"

function Example() {
  return (
    <CodeBlock
      filename="src/notes/filter.ts"
      language="ts"
      lineNumbers
      code={\`export const shown = picked.size
  ? notes.filter((n) => n.tags.some((t) => picked.has(t)))
  : notes\`}
    />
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