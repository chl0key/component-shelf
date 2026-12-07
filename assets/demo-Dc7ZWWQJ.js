var e=`import { SvgLoader, type SvgLoaderName } from "./svg-loaders";

const PICKS: SvgLoaderName[] = ["puff", "oval", "bars", "three-dots", "tail-spin", "rings", "hearts", "grid"];

export default function Demo() {
  return (
    <div className="grid grid-cols-4 gap-x-8 gap-y-6">
      {PICKS.map((name) => (
        <div key={name} title={name} className="flex items-center justify-center">
          <SvgLoader name={name} size={36} />
        </div>
      ))}
    </div>
  );
}
`;export{e as default};