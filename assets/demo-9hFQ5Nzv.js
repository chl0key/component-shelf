var e=`// Demo adapted from the coss ui chat demo (MIT, Copyright (c) 2025 coss.com and Origin UI).
import { Button } from "../coss-button/coss-button";
import { DrawerTrigger } from "../coss-drawer/coss-drawer";
import { ChatDemo } from "./demos/chat-demo";
import { CHAT_SCENARIOS } from "./demos/chat-demo-state";

export default function Demo() {
  return (
    <ChatDemo
      renderTriggers={(select) => (
        <div className="flex flex-wrap justify-center gap-2">
          {CHAT_SCENARIOS.slice(0, 4).map((s) => (
            <DrawerTrigger key={s.value} onClick={() => select(s.value)} render={<Button variant="outline" />}>
              {s.label}
            </DrawerTrigger>
          ))}
        </div>
      )}
    />
  );
}
`;export{e as default};