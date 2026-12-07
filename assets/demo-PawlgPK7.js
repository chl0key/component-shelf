var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { HoverCard, HoverCardCaption, HoverCardContent, HoverCardMedia, HoverCardTrigger } from "../ll-hover-card/ll-hover-card"
import { Button } from "../ll-button/ll-button"
import { Doodle } from "../ll-doodle/ll-doodle"

function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link" asChild>
          <a href="#">@looseleaf</a>
        </Button>
      </HoverCardTrigger>
      <HoverCardContent tape="top">
        <HoverCardMedia>
          <Doodle name="flower" size={88} />
        </HoverCardMedia>
        <HoverCardCaption>@looseleaf</HoverCardCaption>
        <p className="px-1 text-sm text-muted-foreground">shadcn/ui, drawn by hand.</p>
      </HoverCardContent>
    </HoverCard>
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