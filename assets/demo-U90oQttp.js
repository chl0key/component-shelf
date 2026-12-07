var e=`import { useState } from "react";
import { NotificationBell } from "./beui-notification-bell";

export default function Demo() {
  const [count, setCount] = useState(3);
  return <NotificationBell count={count} onCountChange={setCount} />;
}
`;export{e as default};