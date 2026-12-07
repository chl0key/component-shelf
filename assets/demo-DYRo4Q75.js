var e=`import { SplitShowcase } from "./split-showcase";

export default function Demo() {
  return (
    <div className="w-[340px]">
      <SplitShowcase
        compact
        items={[
          { id: "plan", title: <span className="text-lg font-semibold">Plan</span>, tag: "Week 1" },
          { id: "ship", title: <span className="text-lg font-semibold">Ship</span>, tag: "Week 2" },
        ]}
      />
    </div>
  );
}
`;export{e as default};