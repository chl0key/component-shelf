var e=`import {
  VolumeProfile,
  VolumeProfilePlot,
  VolumeProfileSummary,
  VolumeProfileTooltip,
  type VolumeProfileBin,
} from "./beui-volume-profile";

/** Aggregate your executed trades into non-overlapping price ranges upstream.
 * Keep each range's ID stable to morph its bar when volume changes.
 * valueArea is a target: whole bins can cover less, and the POC is always included. */
function DemoView({ data }: { data: readonly VolumeProfileBin[] }) {
  return (
    <VolumeProfile
      data={data}
      label="BTC volume profile"
      unit="BTC"
      valueArea={0.7}
      formatPrice={(price) => \`$\${price.toLocaleString("en-US")}\`}
      formatVolume={(volume) => volume.toLocaleString("en-US", { maximumFractionDigits: 4 })}
    >
      <VolumeProfilePlot />
      <VolumeProfileTooltip />
      <VolumeProfileSummary />
    </VolumeProfile>
  );
}

// Sample data so the shelf can show this chart on its own.
const vols = [2, 5, 9, 14, 20, 26, 18, 12, 7, 3];
const data = vols.map((volume, i) => ({ id: \`b\${i}\`, priceLow: 60000 + i * 500, priceHigh: 60500 + i * 500, volume }));
export default function Demo() { return <DemoView data={data} />; }
`;export{e as default};