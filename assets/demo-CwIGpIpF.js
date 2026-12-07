var e=`// Demo built from the coss ui examples (MIT, Copyright (c) 2025 coss.com and Origin UI).
import PPagination1 from "./demos/p-pagination-1";
import PPagination2 from "./demos/p-pagination-2";
import PPagination3 from "./demos/p-pagination-3";

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <PPagination1 />
      <PPagination2 currentPage={2} totalPages={8} />
      <PPagination3 totalResults={120} />
    </div>
  );
}
`;export{e as default};