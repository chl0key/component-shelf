var e=`import { Sparkline } from "./beui-sparkline";

/** A stat card trend. Append or shift values and the line morphs to them. */
function DemoView({ data, labels }: { data: readonly number[]; labels?: readonly string[] }) {
  return (
    <div className="space-y-2 rounded-2xl border border-border p-4">
      <span className="text-xs text-muted-foreground">Revenue</span>
      <Sparkline
        data={data}
        labels={labels}
        label="Revenue, last 30 days"
        variant="area"
        color="#2563eb"
        height={40}
        showDelta
      />
    </div>
  );
}

// Sample data so the shelf can show this chart on its own.
const data = [12, 14, 13, 17, 16, 19, 22, 21, 24, 23, 27, 26, 30, 29, 33];
export default function Demo() { return <DemoView data={data} />; }
`;export{e as default};