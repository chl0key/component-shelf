var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Button } from "../ll-button/ll-button"
import { Spinner } from "../ll-spinner/ll-spinner"

function Example() {
  return (
    <div className="flex items-center gap-6">
      <Spinner />
      <Spinner className="size-8" aria-label="Fetching your notes" />
      <Button disabled>
        <Spinner />
        Saving
      </Button>
      <Spinner variant="loops" />
      <Spinner variant="write" />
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