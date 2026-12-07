var e=`import {
  DonutChart,
  DonutChartCenter,
  DonutChartLegend,
  DonutChartPlot,
  type DonutSegment,
} from "./beui-donut-chart";

/** Pass a handful of nonnegative parts; shares are computed from the total. */
function DemoView({ segments }: { segments: readonly DonutSegment[] }) {
  return (
    <DonutChart
      segments={segments}
      label="Monthly revenue by plan"
      formatValue={(value) =>
        value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
      }
    >
      <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,16rem)_1fr]">
        <DonutChartPlot>
          <DonutChartCenter totalLabel="Monthly revenue" />
        </DonutChartPlot>
        <DonutChartLegend />
      </div>
    </DonutChart>
  );
}

// Sample data so the shelf can show this chart on its own.
const segments = [
  { id: "free", name: "Free", color: "#94a3b8", value: 1200 },
  { id: "pro", name: "Pro", color: "#2563eb", value: 5400 },
  { id: "team", name: "Team", color: "#0d9488", value: 3800 },
];
export default function Demo() { return <DemoView segments={segments} />; }
`;export{e as default};