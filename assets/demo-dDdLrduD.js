var e=`import {
  LineChart,
  LineChartLegend,
  LineChartPlot,
  type LineChartSeries,
  LineChartTooltip,
} from "./beui-line-chart";

/** Pass one value per category for each series; null leaves a gap. Keep series
 * ids stable and new values morph the lines instead of redrawing them. */
function DemoView({
  series,
  categories,
}: {
  series: readonly LineChartSeries[];
  categories: readonly string[];
}) {
  return (
    <LineChart
      series={series}
      categories={categories}
      variant="area"
      label="Monthly revenue"
      formatValue={(value) => \`$\${value.toLocaleString("en-US")}\`}
    >
      <LineChartPlot height={280} />
      <LineChartTooltip />
      <LineChartLegend />
    </LineChart>
  );
}

// Sample data so the shelf can show this chart on its own.
const categories = ["Jan","Feb","Mar","Apr","May","Jun"];
const series = [
  { id: "pro", name: "Pro", color: "#2563eb", values: [4200, 4800, 5100, 5900, 6400, 7200] },
  { id: "team", name: "Team", color: "#0d9488", values: [2100, 2600, 2400, 3100, 3600, 4100] },
];
export default function Demo() { return <DemoView series={series} categories={categories} />; }
`;export{e as default};