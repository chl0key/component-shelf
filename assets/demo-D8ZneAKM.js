var e=`// Demo written for the shelf.
import { useEffect, useState } from "react";
import { Progress } from "./origin-progress";

export default function Demo() {
  const [value, setValue] = useState(18);
  useEffect(() => {
    const t = setInterval(() => setValue((v) => (v >= 100 ? 8 : v + 6)), 600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-72 space-y-2">
      <p className="text-muted-foreground text-sm">Uploading files, {value}%</p>
      <Progress value={value} />
    </div>
  );
}
`;export{e as default};