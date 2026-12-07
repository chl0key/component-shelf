var e=`import { useState } from "react";
import { ClawCaptcha } from "./feral-claw-captcha";

export default function Demo() {
  const [verified, setVerified] = useState(false);
  return (
    <div className="flex w-[380px] flex-col items-center gap-2">
      <ClawCaptcha onVerify={() => setVerified(true)} />
      <p className="text-xs text-muted-foreground">{verified ? "Verified. Nice grab." : "Drive the claw with the joystick or arrow keys."}</p>
    </div>
  );
}
`;export{e as default};