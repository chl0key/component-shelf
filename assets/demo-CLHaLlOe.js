var e=`import { useState } from "react";

import { FluidSlider } from "./beui-range-slider-fluid";

export default function Demo() {
  const [value, setValue] = useState(35);

  return (
    <div className="w-full max-w-sm">
      <FluidSlider
        sound
        value={value}
        onValueChange={setValue}
        label="Brightness"
        aria-label="Brightness"
      />
    </div>
  );
}
`;export{e as default};