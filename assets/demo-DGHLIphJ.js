var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/dither-chart.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import type { DitherChartSeries } from "./smooth-dither-chart";
import DitherChart, {
  type DitherChartVariant,
} from "./smooth-dither-chart";

const TRAFFIC: DitherChartSeries[] = [
  {
    name: "Visitors",
    points: [
      { label: "Mon", value: 34 },
      { label: "Tue", value: 52 },
      { label: "Wed", value: 41 },
      { label: "Thu", value: 68 },
      { label: "Fri", value: 84 },
      { label: "Sat", value: 61 },
      { label: "Sun", value: 73 },
    ],
  },
  {
    name: "Signups",
    points: [
      { label: "Mon", value: 18 },
      { label: "Tue", value: 24 },
      { label: "Wed", value: 30 },
      { label: "Thu", value: 27 },
      { label: "Fri", value: 44 },
      { label: "Sat", value: 33 },
      { label: "Sun", value: 39 },
    ],
  },
];

const BREAKDOWN: DitherChartSeries[] = [
  {
    name: "Channels",
    points: [
      { label: "Direct", value: 42 },
      { label: "Search", value: 28 },
      { label: "Social", value: 18 },
      { label: "Referral", value: 12 },
    ],
  },
];

const GAUGE: DitherChartSeries[] = [
  { name: "Uptime", points: [{ label: "Current", value: 78 }] },
];

const FUNNEL: DitherChartSeries[] = [
  {
    name: "Funnel",
    points: [
      { label: "Visits", value: 100 },
      { label: "Signups", value: 64 },
      { label: "Trials", value: 38 },
      { label: "Paid", value: 17 },
    ],
  },
];

const HEATMAP: DitherChartSeries[] = [
  {
    name: "Morning",
    points: [
      { label: "Mon", value: 12 },
      { label: "Tue", value: 34 },
      { label: "Wed", value: 55 },
      { label: "Thu", value: 21 },
      { label: "Fri", value: 68 },
      { label: "Sat", value: 40 },
    ],
  },
  {
    name: "Afternoon",
    points: [
      { label: "Mon", value: 48 },
      { label: "Tue", value: 72 },
      { label: "Wed", value: 30 },
      { label: "Thu", value: 88 },
      { label: "Fri", value: 51 },
      { label: "Sat", value: 24 },
    ],
  },
  {
    name: "Evening",
    points: [
      { label: "Mon", value: 90 },
      { label: "Tue", value: 44 },
      { label: "Wed", value: 66 },
      { label: "Thu", value: 15 },
      { label: "Fri", value: 79 },
      { label: "Sat", value: 58 },
    ],
  },
];

const DATA_BY_VARIANT: Record<DitherChartVariant, DitherChartSeries[]> = {
  bar: TRAFFIC,
  bubbles: TRAFFIC,
  donut: BREAKDOWN,
  funnel: FUNNEL,
  gauge: GAUGE,
  heatmap: HEATMAP,
  line: TRAFFIC,
  stacked: TRAFFIC,
};

const CHART_WIDTH = 260;
const CHART_HEIGHT = 150;

const ChartScene = ({ variant }: { variant: DitherChartVariant }) => (
  <div className="flex items-center justify-center p-8">
    <DitherChart
      data={DATA_BY_VARIANT[variant]}
      height={CHART_HEIGHT}
      variant={variant}
      width={CHART_WIDTH}
    />
  </div>
);

const LineDemo = () => <ChartScene variant="line" />;
const BarDemo = () => <ChartScene variant="bar" />;
const StackedDemo = () => <ChartScene variant="stacked" />;
const DonutDemo = () => <ChartScene variant="donut" />;
const GaugeDemo = () => <ChartScene variant="gauge" />;
const FunnelDemo = () => <ChartScene variant="funnel" />;
const HeatmapDemo = () => <ChartScene variant="heatmap" />;
const BubblesDemo = () => <ChartScene variant="bubbles" />;

export const demoScenes = {
  Bar: BarDemo,
  Bubbles: BubblesDemo,
  Donut: DonutDemo,
  Features: LineDemo,
  Funnel: FunnelDemo,
  Gauge: GaugeDemo,
  Heatmap: HeatmapDemo,
  Line: LineDemo,
  Stacked: StackedDemo,
};

function DitherChartDemo() {
  return <LineDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <DitherChartDemo />
    </div>
  );
}
`;export{e as default};