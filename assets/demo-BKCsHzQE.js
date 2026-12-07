var e=`import { useState } from "react";
import { StarRating } from "./beui-star-rating";

export default function Demo() {
  const [rating, setRating] = useState(0);
  return <StarRating value={rating} onValueChange={setRating} size={28} />;
}
`;export{e as default};