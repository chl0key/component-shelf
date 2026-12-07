var e=`import { useState } from "react";
import { AnimatedTabs } from "./rare-animated-tabs";

const TABS = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
];

export default function Demo() {
  const [active, setActive] = useState("home");
  return <AnimatedTabs tabs={TABS} activeTab={active} onChange={setActive} />;
}
`;export{e as default};