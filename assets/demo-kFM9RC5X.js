var e=`import {
  OrderBook,
  OrderBookBalance,
  OrderBookDepthSummary,
  OrderBookHeader,
  type OrderBookLevel,
  OrderBookSide,
  OrderBookSpread,
} from "./beui-order-book";

/** Pass fresh aggregated snapshots from your data source to animate the depth.
 * Hover or focus a level to total the depth up to it; onLevelSelect makes prices clickable. */
function DemoView({
  bids,
  asks,
  onPriceSelect,
}: {
  bids: readonly OrderBookLevel[];
  asks: readonly OrderBookLevel[];
  onPriceSelect?: (price: number) => void;
}) {
  return (
    <OrderBook
      bids={bids}
      asks={asks}
      baseSymbol="SOL"
      quoteSymbol="USD"
      levels={9}
      onLevelSelect={onPriceSelect ? (level) => onPriceSelect(level.price) : undefined}
    >
      <OrderBookHeader />
      <OrderBookSide side="ask" />
      <OrderBookSpread />
      <OrderBookSide side="bid" />
      <OrderBookDepthSummary />
      <OrderBookBalance />
    </OrderBook>
  );
}

// Sample data so the shelf can show this chart on its own.
const bids = Array.from({ length: 10 }, (_, i) => ({ price: 99.9 - i * 0.1, size: 1 + ((i * 7) % 5) * 0.8 }));
const asks = Array.from({ length: 10 }, (_, i) => ({ price: 100.1 + i * 0.1, size: 1 + ((i * 3) % 5) * 0.9 }));
export default function Demo() { return <DemoView bids={bids} asks={asks} />; }
`;export{e as default};