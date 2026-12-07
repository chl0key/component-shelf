var e=`import { useState } from "react";
import { OtpInput } from "./otp-input";

export default function Demo() {
  const [code, setCode] = useState("");
  return (
    <div className="flex flex-col items-center gap-3">
      <OtpInput onComplete={setCode} />
      <p className="h-4 text-xs text-muted-foreground">{code ? \`Entered \${code}\` : "Type or paste a 6-digit code"}</p>
    </div>
  );
}
`;export{e as default};