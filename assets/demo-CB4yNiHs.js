var e=`// Demo written for the shelf.
import { useState } from "react";
import { SegmentedControl, SegmentedControlItem } from "../coss-segmented-control/coss-segmented-control";

const views = ["Day", "Week", "Month", "Year"];

export default function Demo() {
  const [view, setView] = useState("Week");
  return (
    <SegmentedControl>
      {views.map((v) => (
        <SegmentedControlItem
          aria-pressed={view === v}
          data-pressed={view === v ? "" : undefined}
          key={v}
          onClick={() => setView(v)}
        >
          {v}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}
`;export{e as default};