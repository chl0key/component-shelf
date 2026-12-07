var e=`import { StatusBars, fillStatusDays, toIsoDate, type StatusDay } from "./status-bars";

const DAY = 86_400_000;
const today = Date.UTC(2026, 9, 14);
const iso = (daysAgo: number) => toIsoDate(today - daysAgo * DAY);

const incidents: StatusDay[] = [
  { date: iso(41), downtime: 38, incidents: [{ title: "API errors", minutes: 38, status: "down" }] },
  { date: iso(17), degraded: 95, incidents: [{ title: "Slow uploads", minutes: 95, status: "degraded" }] },
  { date: iso(3), degraded: 20 },
];

const days = fillStatusDays(iso(59), iso(0), incidents);

export default function Demo() {
  return (
    <div className="w-[320px]">
      <StatusBars label="API" days={days} maxDays={60} locale="en-US" />
    </div>
  );
}
`;export{e as default};