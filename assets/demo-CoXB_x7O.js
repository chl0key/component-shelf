var e=`import { IpadMockupCard } from "./tablet-mockup";

export default function Demo() {
  return (
    <div style={{ zoom: 0.55 }}>
      <IpadMockupCard variant="spaceGray" visibleRatio={0.62}>
        <div className="grid size-full grid-cols-2 gap-3 bg-gradient-to-br from-sky-100 to-indigo-200 p-6 pt-10">
          <div className="rounded-xl bg-white/70" />
          <div className="rounded-xl bg-white/50" />
          <div className="col-span-2 rounded-xl bg-white/60" />
        </div>
      </IpadMockupCard>
    </div>
  );
}
`;export{e as default};