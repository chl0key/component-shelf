var e=`import {
  CompositionChart,
  CompositionChartLegend,
  CompositionChartPlot,
  type CompositionChartSeries,
} from "./beui-composition-chart";

/** Pass raw nonnegative values; each complete period is normalized to 100%. */
function DemoView({
  series,
  periods,
  view = "bar",
}: {
  series: readonly CompositionChartSeries[];
  periods: readonly string[];
  /** The same component supports both views. */
  view?: "bar" | "area";
}) {
  return (
    <CompositionChart series={series} periods={periods} view={view} label="Channel share over time">
      <div className="grid gap-4">
        <CompositionChartPlot />
        <CompositionChartLegend />
      </div>
    </CompositionChart>
  );
}

// Sample data so the shelf can show this chart on its own.
const periods = ["Q1","Q2","Q3","Q4"];
const series = [
  { id: "search", name: "Search", color: "#2563eb", values: [40, 42, 38, 45] },
  { id: "social", name: "Social", color: "#f59e0b", values: [25, 28, 32, 30] },
  { id: "email", name: "Email", color: "#0d9488", values: [20, 18, 19, 15] },
];
export default function Demo() { return <DemoView series={series} periods={periods} />; }
`;export{e as default};