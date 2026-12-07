var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Button } from "../ll-button/ll-button"
import { Collapsible, CollapsibleContent, CollapsibleIndicator, CollapsibleTrigger } from "../ll-collapsible/ll-collapsible"

function Example() {
  return (
    <Collapsible className="w-[350px]">
      <CollapsibleTrigger asChild>
        <Button variant="link">
          Show details
          <CollapsibleIndicator />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent bracket="curly">Folded away until you ask.</CollapsibleContent>
    </Collapsible>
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