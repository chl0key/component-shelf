var e=`import { BrandOrbs, type BrandOrbVariant } from "./brand-orbs";

const picks: BrandOrbVariant[] = ["claude", "openai", "figma", "github"];

export default function Demo() {
  return (
    <div className="grid h-[190px] w-[340px] max-w-full grid-cols-4 overflow-hidden rounded-xl border border-border bg-[#050608]">
      {picks.map((variant) => (
        <BrandOrbs key={variant} variant={variant} />
      ))}
    </div>
  );
}
`;export{e as default};