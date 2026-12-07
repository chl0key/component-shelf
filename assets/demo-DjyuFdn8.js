var e=`import {
  LiquidityHeatmap,
  LiquidityHeatmapLegend,
  LiquidityHeatmapPlot,
  type LiquiditySnapshot,
} from "./beui-liquidity-heatmap";

/** Supply time-ordered snapshots with consistent price buckets and stable IDs. */
function DemoView({
  snapshots,
}: {
  snapshots: readonly LiquiditySnapshot[];
}) {
  return (
    <LiquidityHeatmap snapshots={snapshots} unit="SOL" maxSize={2400}>
      <LiquidityHeatmapPlot />
      <LiquidityHeatmapLegend />
    </LiquidityHeatmap>
  );
}

// Sample data so the shelf can show this chart on its own.
const snapshots = Array.from({ length: 12 }, (_, t) => ({
  id: \`t\${t}\`, label: \`10:\${String(t * 5).padStart(2, "0")}\`, price: 150 + Math.sin(t / 2) * 2,
  levels: Array.from({ length: 10 }, (_, k) => ({ price: 145 + k, size: 300 + ((k * 37 + t * 53) % 9) * 220 })),
}));
export default function Demo() { return <DemoView snapshots={snapshots} />; }
`;export{e as default};