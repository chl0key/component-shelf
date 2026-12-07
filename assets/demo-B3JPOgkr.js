var e=`import {
  BumpChart,
  BumpChartLegend,
  BumpChartPlot,
  type BumpChartSeries,
} from "./beui-bump-chart";

/** Supply new rank arrays to animate between snapshots; keep series IDs stable. */
function DemoView({
  series,
  periods,
}: {
  series: readonly BumpChartSeries[];
  periods: readonly string[];
}) {
  return (
    <BumpChart series={series} periods={periods} label="Product rankings">
      <BumpChartPlot />
      <BumpChartLegend />
    </BumpChart>
  );
}

// Sample data so the shelf can show this chart on its own.
const periods = ["2021","2022","2023","2024","2025"];
const series = [
  { id: "a", name: "Atlas", ranks: [1, 1, 2, 3, 2] }, { id: "b", name: "Beacon", ranks: [2, 3, 1, 1, 1] },
  { id: "c", name: "Cedar", ranks: [3, 2, 3, 2, 4] }, { id: "d", name: "Delta", ranks: [4, 4, 4, 4, 3] },
];
export default function Demo() { return <DemoView series={series} periods={periods} />; }
`;export{e as default};