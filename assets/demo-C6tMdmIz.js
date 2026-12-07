var e=`import {
  SankeyChart,
  SankeyChartPlot,
  SankeyChartTooltip,
  type SankeyLink,
  type SankeyNode,
} from "./beui-sankey-chart";

/** Pass nodes and weighted links between their ids; columns follow the flows. */
function DemoView({
  nodes,
  links,
}: {
  nodes: readonly SankeyNode[];
  links: readonly SankeyLink[];
}) {
  return (
    <SankeyChart
      nodes={nodes}
      links={links}
      label="Income statement"
      formatValue={(value) => \`$\${value.toLocaleString("en-US")}M\`}
    >
      <SankeyChartPlot className="h-80 min-w-0" />
      <SankeyChartTooltip />
    </SankeyChart>
  );
}

// Sample data so the shelf can show this chart on its own.
const nodes = [
  { id: "visits", label: "Visits" }, { id: "signup", label: "Sign-up" }, { id: "bounce", label: "Left" },
  { id: "trial", label: "Trial" }, { id: "paid", label: "Paid" }, { id: "churn", label: "Churned" },
];
const links = [
  { source: "visits", target: "signup", value: 600 }, { source: "visits", target: "bounce", value: 400 },
  { source: "signup", target: "trial", value: 450 }, { source: "signup", target: "churn", value: 150 },
  { source: "trial", target: "paid", value: 280 }, { source: "trial", target: "churn", value: 170 },
];
export default function Demo() { return <div className="w-full min-w-0 max-w-full overflow-hidden"><DemoView nodes={nodes} links={links} /></div>; }
`;export{e as default};