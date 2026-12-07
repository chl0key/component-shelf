var e=`import { PhoneMockupCard } from "./phone-mockup";

function Screen() {
  return (
    <div className="flex size-full flex-col gap-3 bg-gradient-to-b from-orange-100 to-rose-200 px-5 pt-14">
      <div className="h-4 w-28 rounded bg-black/20" />
      <div className="h-24 rounded-2xl bg-white/70" />
      <div className="h-3 w-40 rounded bg-black/15" />
      <div className="h-3 w-32 rounded bg-black/10" />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="flex items-end gap-4" style={{ zoom: 0.55 }}>
      <PhoneMockupCard variant="orange" visibleRatio={0.62}>
        <Screen />
      </PhoneMockupCard>
      <PhoneMockupCard variant="titanium" visibleRatio={0.62} showDynamicIsland={false}>
        <Screen />
      </PhoneMockupCard>
    </div>
  );
}
`;export{e as default};