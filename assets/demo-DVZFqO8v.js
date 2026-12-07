var e=`import {
  Treemap,
  TreemapLegend,
  TreemapPlot,
  TreemapTooltip,
  type TreemapNode,
} from "./beui-treemap";

/** Supply leaves with values, or groups with children. Keep IDs stable to
 * morph their tiles when values change. Group totals are derived from leaves. */
function DemoView({ data }: { data: readonly TreemapNode[] }) {
  return (
    <Treemap
      data={data}
      label="Portfolio allocation"
      formatValue={(value) => \`$\${value.toLocaleString("en-US")}\`}
    >
      <TreemapPlot className="h-80" />
      <TreemapTooltip />
      <TreemapLegend showValues />
    </Treemap>
  );
}

// Sample data so the shelf can show this chart on its own.
const data = [
  { id: "stocks", label: "Stocks", children: [
    { id: "us", label: "US", value: 42000 }, { id: "intl", label: "International", value: 18000 } ] },
  { id: "bonds", label: "Bonds", value: 22000 },
  { id: "cash", label: "Cash", value: 8000 },
  { id: "realestate", label: "Real estate", value: 10000 },
];
export default function Demo() { return <DemoView data={data} />; }
`;export{e as default};