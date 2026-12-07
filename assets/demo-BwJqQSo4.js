var e=`import {
  FunnelChart,
  FunnelChartPlot,
  FunnelChartSummary,
  type FunnelStage,
} from "./beui-funnel-chart";

function DemoView({ stages }: { stages: readonly FunnelStage[] }) {
  return (
    <FunnelChart stages={stages} direction="vertical" unit="people">
      <FunnelChartPlot />
      <FunnelChartSummary />
    </FunnelChart>
  );
}

// Sample data so the shelf can show this chart on its own.
const stages = [
  { id: "visit", label: "Visited", value: 10000 }, { id: "signup", label: "Signed up", value: 4200 },
  { id: "active", label: "Active", value: 2100 }, { id: "paid", label: "Paid", value: 640 },
];
export default function Demo() { return <DemoView stages={stages} />; }
`;export{e as default};