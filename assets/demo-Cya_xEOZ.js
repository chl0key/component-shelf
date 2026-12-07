var e=`import { SvgSpinner, type SvgSpinnerName } from "./svg-spinners";

const PICKS: SvgSpinnerName[] = [
  "3-dots-bounce", "90-ring-with-bg", "bars-scale", "blocks-shuffle-3", "pulse-rings-multiple",
  "12-dots-scale-rotate", "gooey-balls-2", "wifi-fade", "tadpole", "clock",
];

export default function Demo() {
  return (
    <div className="grid grid-cols-5 gap-x-7 gap-y-5">
      {PICKS.map((name) => (
        <div key={name} title={name} className="flex items-center justify-center">
          <SvgSpinner name={name} size={28} className={name.includes("ring") ? "text-primary" : undefined} />
        </div>
      ))}
    </div>
  );
}
`;export{e as default};