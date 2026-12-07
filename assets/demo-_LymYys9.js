var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/batch-gesture-tray.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { BatchGestureTray } from "./easy-batch-gesture-tray";
import { Terminal, Sparkles } from 'lucide-react';

export default function Demo() {
return (
        <div className="py-6 w-full max-w-lg mx-auto">
          <BatchGestureTray
            items={[
              { id: '1', title: 'cluster-config.prod.yaml', subtitle: 'Modified 3m ago by alex' },
              { id: '2', title: 'telemetry-collector.ts', subtitle: 'Modified 14m ago by sarah' },
              { id: '3', title: 'database-migration.sql', subtitle: 'Modified 1h ago by system' },
              { id: '4', title: 'docker-compose.edge.json', subtitle: 'Modified 3h ago by dev' },
            ]}
            actions={[
              { id: 'export', label: 'Export', icon: <Terminal className="w-3.5 h-3.5" />, action: async () => { } },
              { id: 'archive', label: 'Archive', icon: <Sparkles className="w-3.5 h-3.5" />, action: async () => { } },
            ]}
          />
        </div>
      );
}
`;export{e as default};