var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Bookmark, BookmarkRibbon } from "../ll-bookmark/ll-bookmark"
import { Card, CardContent, CardHeader, CardTitle } from "../ll-card/ll-card"
import { Paper } from "../ll-paper/ll-paper"

function Example() {
  return (
    <div className="flex flex-col gap-6">
      <Card className="relative w-72">
        <Bookmark className="absolute -top-1 end-6" defaultPressed>
          Save this article
        </Bookmark>
        <CardHeader>
          <CardTitle>Field notes</CardTitle>
        </CardHeader>
        <CardContent>Press the ribbon to save or unsave.</CardContent>
      </Card>
      <Paper className="relative w-72 p-6">
        <BookmarkRibbon tone="grape" className="absolute -top-1 end-8" />
        A plain ribbon, just for looks.
      </Paper>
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