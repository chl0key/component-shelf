var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/metric-hud.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: based on the upstream demo; imports point at files on this shelf, default-exported for the gallery.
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

import { MetricHUD } from "./easy-metric-hud";

export default function Demo() {
return (
        <div className="w-full">
          <MetricHUD
            metrics={[
              {
                id: 'latency',
                label: 'p99 API Latency',
                value: '14.2',
                unit: 'ms',
                delta: { value: '-18.4%', trend: 'down', isPositiveGood: true },
                status: 'normal',
                timeSeries: {
                  '1h': [18, 17, 16.5, 15, 14.8, 14.2],
                  '24h': [26, 24, 21, 19, 18, 16, 14.2],
                  '7d': [34, 31, 28, 24, 20, 16, 14.2],
                  '30d': [45, 38, 32, 28, 22, 18, 14.2],
                },
              },
              {
                id: 'throughput',
                label: 'Global Throughput',
                value: '84.5k',
                unit: 'req/s',
                delta: { value: '+12.1%', trend: 'up', isPositiveGood: true },
                status: 'normal',
                timeSeries: {
                  '1h': [62, 68, 72, 75, 81, 84.5],
                  '24h': [40, 52, 65, 74, 80, 84.5],
                  '7d': [30, 45, 60, 70, 78, 84.5],
                  '30d': [20, 35, 50, 65, 75, 84.5],
                },
              },
              {
                id: 'errors',
                label: 'Error Rate',
                value: '0.002',
                unit: '%',
                delta: { value: '-0.04%', trend: 'down', isPositiveGood: true },
                status: 'normal',
                timeSeries: {
                  '1h': [0.008, 0.006, 0.005, 0.003, 0.002],
                  '24h': [0.012, 0.009, 0.006, 0.004, 0.002],
                  '7d': [0.02, 0.015, 0.01, 0.005, 0.002],
                  '30d': [0.05, 0.03, 0.018, 0.008, 0.002],
                },
              },
            ]}
            defaultTimeRange="24h"
          />
        </div>
      );
}
`;export{e as default};