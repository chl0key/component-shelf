var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Button } from "../ll-button/ll-button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "../ll-empty/ll-empty"

function Example() {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia pose="search" />
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>Nothing matches your search. Try a shorter word.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Clear search</Button>
      </EmptyContent>
    </Empty>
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