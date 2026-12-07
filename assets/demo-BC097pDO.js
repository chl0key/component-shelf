var e=`// Demo written for the shelf.
import { ChevronDownIcon } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./origin-collapsible";

export default function Demo() {
  return (
    <Collapsible className="w-72 space-y-2">
      <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md border px-3 py-2 font-medium text-sm [&[data-state=open]>svg]:rotate-180">
        Show release notes
        <ChevronDownIcon className="transition-transform" size={16} />
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-md border px-3 py-2 text-muted-foreground text-sm">
        Faster search, a new dark theme and fixes for sign-in on mobile.
      </CollapsibleContent>
    </Collapsible>
  );
}
`;export{e as default};