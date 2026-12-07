var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Rating } from "../ll-rating/ll-rating"

function Example() {
  return <Rating defaultValue={3} allowHalf aria-label="Rate this notebook" />
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Example />
    </div>
  )
}
`;export{e as default};