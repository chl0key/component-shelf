var e=`import { IpodMockupCard } from "./ipod-mockup";

export default function Demo() {
  return (
    <div style={{ zoom: 0.52 }}>
      <IpodMockupCard variant="silver">
        <div className="flex size-full flex-col bg-gradient-to-b from-sky-50 to-sky-200 p-3 font-sans text-[11px] text-neutral-800">
          <div className="mb-2 border-b border-black/10 pb-1 text-center font-semibold">Now Playing</div>
          <div className="font-semibold">Clair de Lune</div>
          <div className="text-neutral-500">Debussy</div>
          <div className="mt-auto h-1.5 rounded-full bg-black/10">
            <div className="h-full w-2/5 rounded-full bg-sky-500" />
          </div>
        </div>
      </IpodMockupCard>
    </div>
  );
}
`;export{e as default};