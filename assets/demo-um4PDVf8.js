var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/sections/NewComponentsShowcase.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { cn } from "@/lib/utils";
import { AdvancedDataTable, type ColumnDef } from "./easy-advanced-data-table";
import { Chat } from "../easy-chat/easy-chat";

// =============================================================================
// 2. ADVANCED DATA TABLE LIVE SHOWCASE
// =============================================================================

interface ComponentRecord {
  id: string;
  name: string;
  category: 'Motion' | 'AI' | 'Interactive' | 'Form' | 'Layout';
  status: 'Stable' | 'New' | 'Beta';
  downloads: string;
  bundleSize: string;
  rating: number;
  author: string;
  dependencies: string[];
}

const SAMPLE_COMPONENTS_DATA: ComponentRecord[] = [
  {
    id: 'comp_01',
    name: 'AI Response',
    category: 'AI',
    status: 'New',
    downloads: '14,280',
    bundleSize: '3.4 KB',
    rating: 4.9,
    author: 'EasyUI Core',
    dependencies: ["motion/react", 'lucide-react'],
  },
  {
    id: 'comp_02',
    name: 'Advanced Data Table',
    category: 'Interactive',
    status: 'New',
    downloads: '18,920',
    bundleSize: '4.8 KB',
    rating: 5.0,
    author: 'EasyUI Core',
    dependencies: ["motion/react", 'lucide-react'],
  },
  {
    id: 'comp_03',
    name: 'Chat',
    category: 'AI',
    status: 'New',
    downloads: '12,450',
    bundleSize: '4.1 KB',
    rating: 4.9,
    author: 'EasyUI Core',
    dependencies: ["motion/react", 'lucide-react'],
  },
  {
    id: 'comp_04',
    name: 'AI Agent Activity',
    category: 'AI',
    status: 'New',
    downloads: '9,830',
    bundleSize: '3.1 KB',
    rating: 4.8,
    author: 'EasyUI Core',
    dependencies: ["motion/react", 'lucide-react'],
  },
  {
    id: 'comp_05',
    name: 'Magnetic Button',
    category: 'Motion',
    status: 'Stable',
    downloads: '42,100',
    bundleSize: '1.8 KB',
    rating: 4.9,
    author: 'Design Systems Lab',
    dependencies: ["motion/react"],
  },
  {
    id: 'comp_06',
    name: 'Spotlight Card',
    category: 'Motion',
    status: 'Stable',
    downloads: '38,400',
    bundleSize: '1.5 KB',
    rating: 4.8,
    author: 'Design Systems Lab',
    dependencies: ["motion/react"],
  },
  {
    id: 'comp_07',
    name: 'Morphing Dialog',
    category: 'Interactive',
    status: 'Stable',
    downloads: '29,300',
    bundleSize: '2.6 KB',
    rating: 4.9,
    author: 'EasyUI Core',
    dependencies: ["motion/react", 'lucide-react'],
  },
  {
    id: 'comp_08',
    name: 'Interactive Timeline',
    category: 'Interactive',
    status: 'Stable',
    downloads: '24,100',
    bundleSize: '3.8 KB',
    rating: 4.7,
    author: 'DevOps Tooling',
    dependencies: ["motion/react", 'lucide-react'],
  },
  {
    id: 'comp_09',
    name: 'Animated Tabs',
    category: 'Layout',
    status: 'Stable',
    downloads: '51,200',
    bundleSize: '1.4 KB',
    rating: 5.0,
    author: 'EasyUI Core',
    dependencies: ["motion/react"],
  },
  {
    id: 'comp_10',
    name: 'Notification Stack',
    category: 'Interactive',
    status: 'Stable',
    downloads: '31,800',
    bundleSize: '2.9 KB',
    rating: 4.8,
    author: 'Design Systems Lab',
    dependencies: ["motion/react", 'lucide-react'],
  },
  {
    id: 'comp_11',
    name: 'Floating Action Dock',
    category: 'Layout',
    status: 'Stable',
    downloads: '22,400',
    bundleSize: '2.2 KB',
    rating: 4.7,
    author: 'Apple HIG Concepts',
    dependencies: ["motion/react"],
  },
  {
    id: 'comp_12',
    name: 'Origin Dropdown',
    category: 'Form',
    status: 'Beta',
    downloads: '16,700',
    bundleSize: '2.5 KB',
    rating: 4.6,
    author: 'Form Primitives',
    dependencies: ["motion/react", 'lucide-react'],
  },
];

const AdvancedDataTableLiveShowcase: React.FC = () => {
  const [data, setData] = useState<ComponentRecord[]>(SAMPLE_COMPONENTS_DATA);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const columns: ColumnDef<ComponentRecord>[] = [
    {
      id: 'name',
      header: 'Component',
      accessorKey: 'name',
      sortable: true,
      cell: ({ row }) => (
        <div className="flex items-center gap-2.5">
          <span className="font-medium text-foreground">{row.name}</span>
          {row.status === 'New' && (
            <span className="px-2 py-0.5 text-[11px] rounded-full bg-muted/60 text-muted-foreground border border-border/50 font-normal">
              New
            </span>
          )}
        </div>
      ),
    },
    {
      id: 'category',
      header: 'Category',
      accessorKey: 'category',
      sortable: true,
      filterable: true,
      filterOptions: [
        { label: 'Motion', value: 'Motion' },
        { label: 'AI', value: 'AI' },
        { label: 'Interactive', value: 'Interactive' },
        { label: 'Layout', value: 'Layout' },
        { label: 'Form', value: 'Form' },
      ],
      cell: ({ value }) => (
        <span className="text-muted-foreground font-normal">
          {value}
        </span>
      ),
    },
    {
      id: 'downloads',
      header: 'Weekly Installs',
      accessorKey: 'downloads',
      sortable: true,
      align: 'right',
      cell: ({ value }) => <span className="tabular-nums text-foreground/85 font-normal">{value}</span>,
    },
    {
      id: 'bundleSize',
      header: 'Gzip Size',
      accessorKey: 'bundleSize',
      sortable: true,
      align: 'right',
      cell: ({ value }) => <span className="tabular-nums text-muted-foreground font-normal">{value}</span>,
    },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      sortable: true,
      filterable: true,
      filterOptions: [
        { label: 'Stable', value: 'Stable' },
        { label: 'New', value: 'New' },
        { label: 'Beta', value: 'Beta' },
      ],
      cell: ({ value }) => {
        const isStable = value === 'Stable';
        const isNew = value === 'New';
        return (
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-normal">
            <span
              className={cn(
                'w-1.5 h-1.5 rounded-full',
                isStable ? 'bg-emerald-500' : isNew ? 'bg-foreground' : 'bg-amber-500'
              )}
            />
            {value}
          </span>
        );
      },
    },
  ];

  const handleBulkDelete = (ids: string[]) => {
    setData((prev) => prev.filter((item) => !ids.includes(item.id)));
    setActionMessage(\`Removed \${ids.length} selected record(s) from table.\`);
    setTimeout(() => setActionMessage(null), 3000);
  };

  const handleBulkExport = (ids: string[]) => {
    const selected = data.filter((d) => ids.includes(d.id));
    setActionMessage(\`Exported \${selected.length} records as JSON payload.\`);
    setTimeout(() => setActionMessage(null), 3000);
  };

  return (
    <div
      style={{ fontFamily: "var(--font-sans, 'Geist', sans-serif)" }}
      className="w-full max-w-4xl mx-auto space-y-3 sm:space-y-4 py-2 sm:py-6 font-sans"
    >
      {actionMessage && (
        <div className="p-3 rounded-lg border border-border/60 bg-card/50 text-xs text-foreground flex items-center gap-2 font-sans">
          <Check className="w-3.5 h-3.5 text-emerald-500" />
          <span>{actionMessage}</span>
        </div>
      )}

      <AdvancedDataTable
        title="Component Registry"
        data={data}
        columns={columns}
        defaultPageSize={5}
        onBulkDelete={handleBulkDelete}
        onBulkExport={handleBulkExport}
        renderSubComponent={(row) => (
          <div className="p-4 rounded-xl border border-border/50 bg-muted/20 space-y-3 text-xs font-sans">
            <div className="flex items-center justify-between border-b border-border/40 pb-2.5">
              <span className="font-medium text-foreground">
                {row.name} Specifications
              </span>
              <span className="text-xs text-muted-foreground font-normal">Author: {row.author}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-3 rounded-lg bg-card/40 border border-border/40">
                <div className="text-xs text-muted-foreground font-normal">Tree-shake efficiency</div>
                <div className="text-sm font-medium text-foreground tabular-nums mt-1">99.4%</div>
              </div>
              <div className="p-3 rounded-lg bg-card/40 border border-border/40">
                <div className="text-xs text-muted-foreground font-normal">Dependencies</div>
                <div className="text-xs text-foreground/80 mt-1 truncate">
                  {row.dependencies.join(', ')}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-card/40 border border-border/40">
                <div className="text-xs text-muted-foreground font-normal">Verification</div>
                <div className="text-sm font-medium text-foreground mt-1">100% Verified</div>
              </div>
            </div>
          </div>
        )}
      />
    </div>
  );
};

export default AdvancedDataTableLiveShowcase;
`;export{e as default};