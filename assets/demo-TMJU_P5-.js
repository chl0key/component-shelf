var e=`import { useState } from "react";
import Calendar from "./smooth-calendar";

export default function Demo() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 3));
  return (
    <div className="smooth-scope flex justify-center">
      <Calendar className="rounded-lg border border-border shadow-sm" defaultMonth={new Date(2026, 11, 1)} mode="single" onSelect={setDate} selected={date} />
    </div>
  );
}
`;export{e as default};