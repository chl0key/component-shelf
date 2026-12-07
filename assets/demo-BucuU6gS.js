var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/table.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies.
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

import { useState } from "react";
import { Table, type TableColumn, type TableSort } from "../diorama-table/diorama-table";

const projects = [
  { name: "Brand guidelines", owner: "Alex", stage: "Review" },
  { name: "Website", owner: "Sam", stage: "In progress" },
  { name: "Launch assets", owner: "Jo", stage: "Ready" },
];
type Project = (typeof projects)[number];
const columns: TableColumn<Project>[] = [
  { key: "name", header: "Project", isSortable: true, cell: (row) => row.name },
  { key: "owner", header: "Owner", width: 72, cell: (row) => row.owner },
  { key: "stage", header: "Stage", width: 104, cell: (row) => row.stage },
];

export default function Demo() {
  const [sort, setSort] = useState<TableSort | null>(null);
  const rows = sort ? [...projects].sort((a, b) => a.name.localeCompare(b.name) * (sort.direction === "ascending" ? 1 : -1)) : projects;
  return (
    <div className="diorama-scope w-full max-w-md">
      <Table caption="Project overview" className="w-full min-w-0" size="sm" minWidth={340} columns={columns} rows={rows} getRowId={(row) => row.name} sort={sort} onSortChange={setSort} />
    </div>
  );
}
`;export{e as default};