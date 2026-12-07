var e=`import {
  type Candle,
  CandlestickChart,
  CandlestickChartLegend,
  CandlestickChartPlot,
} from "./beui-candlestick-chart";

/** Pass candles oldest first with stable ids. Update the last candle as trades
 * print and append a new one when its interval opens. */
function DemoView({
  candles,
  lastPrice,
}: {
  candles: readonly Candle[];
  lastPrice?: number;
}) {
  return (
    <CandlestickChart
      candles={candles}
      lastPrice={lastPrice}
      label="ETH / USD, 5 minute candles"
      formatPrice={(value) => value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    >
      <CandlestickChartLegend />
      <CandlestickChartPlot height={320} className="mt-4" />
    </CandlestickChart>
  );
}

// Sample data so the shelf can show this chart on its own.
const closes = [100, 102, 101, 104, 103, 106, 108, 107, 110, 109, 112, 111, 114, 113, 116];
const candles = closes.map((close, i) => {
  const open = i === 0 ? 99 : closes[i - 1];
  return { id: \`c\${i}\`, label: \`\${9 + Math.floor(i / 4)}:\${String((i % 4) * 15).padStart(2, "0")}\`, open, close, high: Math.max(open, close) + 1.5, low: Math.min(open, close) - 1.5, volume: 800 + ((i * 131) % 7) * 150 };
});
export default function Demo() { return <DemoView candles={candles} lastPrice={116} />; }
`;export{e as default};