var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { SignaturePad } from "../ll-signature-pad/ll-signature-pad"

function Example() {
  return (
    <form onSubmit={(e) => { e.preventDefault(); console.log(new FormData(e.currentTarget).get("signature")) }}>
      <SignaturePad name="signature" required />
      <button type="submit">Sign</button>
    </form>
  )
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Example />
    </div>
  )
}
`;export{e as default};