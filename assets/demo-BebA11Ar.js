var e=`import {
  Collapsible,
  CollapsibleContent,
  CollapsibleIndicator,
  CollapsibleTrigger,
  useCollapsible,
} from "./beui-collapsible";

function Details() {
  const { open, setOpen } = useCollapsible();

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium">Additional information</span>
        <CollapsibleTrigger render={<button type="button" className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-40" />}>
          {open ? "Hide details" : "Show details"}
          <CollapsibleIndicator />
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent contentClassName="space-y-3 pt-3 text-sm text-muted-foreground">
        <p>Keep extra information tucked away until you need it.</p>
        <button type="button" onClick={() => setOpen(false)} className="rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-40">
          Close details
        </button>
      </CollapsibleContent>
    </>
  );
}

export default function Demo() {
  return (
    <Collapsible
      className="w-[320px] rounded-2xl border border-border bg-background p-4"
      contentClassName="grid"
    >
      <Details />
    </Collapsible>
  );
}
`;export{e as default};