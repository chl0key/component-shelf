var e=`import {
  StatusBar,
  StatusBarLegend,
  StatusBarPlot,
  StatusBarTooltip,
  type StatusBarDatum,
  type StatusBarStatus,
} from "./beui-status-bar";

/** Pass your service history in chronological order. Replace a period's status
 * with the same ID to crossfade its bar without replaying the entire history. */
function DemoView({
  data,
  statuses,
}: {
  data: readonly StatusBarDatum[];
  statuses?: readonly StatusBarStatus[];
}) {
  return (
    <StatusBar data={data} statuses={statuses} label="API status">
      <StatusBarPlot />
      <StatusBarTooltip />
      <StatusBarLegend />
    </StatusBar>
  );
}

// Sample data so the shelf can show this chart on its own.
const pattern = ["operational","operational","operational","degraded","operational","operational","outage","operational","maintenance","operational"];
const data = Array.from({ length: 30 }, (_, i) => ({ id: \`d\${i}\`, label: \`Nov \${i + 1}\`, status: pattern[i % pattern.length] }));
export default function Demo() { return <DemoView data={data} />; }
`;export{e as default};