var e=`// Demo written for the shelf.
import { Input } from "../coss-input/coss-input";
import { Label } from "../coss-label/coss-label";

export default function Demo() {
  return (
    <div className="flex w-64 flex-col gap-2">
      <Label htmlFor="coss-label-demo">Email address</Label>
      <Input id="coss-label-demo" placeholder="you@example.com" type="email" />
    </div>
  );
}
`;export{e as default};