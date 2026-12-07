var e=`import { PageButtons, type PageButtonVariant } from "./page-buttons";

const picks: PageButtonVariant[] = ["understory-arrow-pill", "meridian-keycap-primary", "aster-glass-access", "attune-thermal"];

export default function Demo() {
  return (
    <div className="grid h-[190px] w-[340px] max-w-full grid-cols-2 grid-rows-2 overflow-hidden rounded-xl border border-border">
      {picks.map((variant) => (
        <PageButtons key={variant} variant={variant} style={{ minHeight: 0 }} />
      ))}
    </div>
  );
}
`;export{e as default};