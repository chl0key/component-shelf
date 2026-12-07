var e=`import { Orb, type OrbVariant } from "./aicss-orb";

const ROW: OrbVariant[] = ["S1", "S3", "B1", "B4", "C1", "C3", "G1", "M1"];

export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-center gap-4">
        {ROW.map((v) => (
          <Orb key={v} variant={v} size={24} />
        ))}
      </div>
      <Orb variant="B2" label="Searching the web…" pill />
    </div>
  );
}
`;export{e as default};