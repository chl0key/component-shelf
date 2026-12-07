var e=`import { ActiveSessions, type ActiveSession } from "./active-sessions";

const now = Date.now();
const sessions: ActiveSession[] = [
  { id: "1", device: "laptop", browser: "Safari", os: "macOS", location: "Lisbon, PT", lastActiveAt: now, current: true },
  { id: "2", device: "phone", browser: "Chrome", os: "Android", location: "Berlin, DE", lastActiveAt: now - 3 * 3_600_000, flag: "New location" },
];

const wait = () => new Promise((resolve) => setTimeout(resolve, 600));

export default function Demo() {
  return (
    <div className="w-[340px]" style={{ zoom: 0.8 }}>
      <ActiveSessions
        defaultSessions={sessions}
        description={null}
        onRevoke={wait}
        onRevokeOthers={wait}
      />
    </div>
  );
}
`;export{e as default};