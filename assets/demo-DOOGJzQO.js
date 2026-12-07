var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Separator } from "../ll-separator/ll-separator"

function Example() {
  return (
    <div className="w-72">
      <h4 className="font-bold">Field notes</h4>
      <p className="text-sm text-muted-foreground">Sketches and half-thoughts.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Blog</span>
        <Separator orientation="vertical" variant="wavy" />
        <span>Docs</span>
        <Separator orientation="vertical" variant="wavy" />
        <span>Source</span>
      </div>
      <Separator className="my-4" variant="stitched">or</Separator>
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