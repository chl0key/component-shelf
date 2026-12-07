var e=`import { BrowserMockupCard } from "./browser-mockup";

export default function Demo() {
  return (
    <div className="w-[300px]" style={{ zoom: 0.9 }}>
      <BrowserMockupCard url="example.com/dashboard" className="[&>div:last-child]:h-44">
        <div className="flex size-full flex-col gap-2 p-3">
          <div className="h-3 w-24 rounded bg-foreground/15" />
          <div className="grid flex-1 grid-cols-3 gap-2">
            <div className="rounded-md bg-gradient-to-br from-sky-300 to-indigo-400" />
            <div className="rounded-md bg-muted" />
            <div className="rounded-md bg-muted" />
          </div>
          <div className="h-2 w-40 rounded bg-foreground/10" />
        </div>
      </BrowserMockupCard>
    </div>
  );
}
`;export{e as default};