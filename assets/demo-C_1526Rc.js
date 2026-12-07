var e=`import {
  BarChart,
  BarChartLegend,
  BarChartPlot,
  type BarChartSeries,
  BarChartTooltip,
} from "./beui-bar-chart";

/** Pass one nonnegative value per category for each series. Keep category
 * labels and series ids stable so bars grow, shrink and reorder in place. */
function DemoView({
  series,
  categories,
}: {
  series: readonly BarChartSeries[];
  categories: readonly string[];
}) {
  return (
    <BarChart
      series={series}
      categories={categories}
      layout="stacked"
      sort="descending"
      label="Revenue by region"
      formatValue={(value) => \`$\${value.toLocaleString("en-US")}\`}
    >
      <BarChartPlot />
      <BarChartTooltip />
      <BarChartLegend />
    </BarChart>
  );
}

// Sample data so the shelf can show this chart on its own.
const categories = ["Jan","Feb","Mar","Apr","May","Jun"];
const series = [
  { id: "new", name: "New", color: "#2563eb", values: [120, 150, 132, 180, 210, 240] },
  { id: "returning", name: "Returning", color: "#f59e0b", values: [80, 95, 110, 105, 130, 150] },
];
export default function Demo() { return <DemoView series={series} categories={categories} />; }
`;export{e as default};