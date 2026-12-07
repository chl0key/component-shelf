var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Button } from "../ll-button/ll-button"

function Example() {
  return (
    <div className="flex gap-3">
      <Button>Save changes</Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="destructive" size="sm">Delete</Button>
      <Button asChild variant="link">
        <a href="#">Read the docs</a>
      </Button>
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