var e=`import { LaptopMockupCard } from "./laptop-mockup";

export default function Demo() {
  return (
    <div style={{ zoom: 0.7 }}>
      <LaptopMockupCard variant="titanium">
        <div className="flex size-full flex-col gap-2 bg-gradient-to-br from-slate-800 to-indigo-900 p-4">
          <div className="h-3 w-24 rounded bg-white/30" />
          <div className="grid flex-1 grid-cols-3 gap-2">
            <div className="rounded-md bg-white/15" />
            <div className="rounded-md bg-white/10" />
            <div className="rounded-md bg-indigo-400/40" />
          </div>
        </div>
      </LaptopMockupCard>
    </div>
  );
}
`;export{e as default};