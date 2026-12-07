var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/digit-roll.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import DigitRoll from "./smooth-digit-roll";
import { useState } from "react";

function DigitRollDemo() {
  const [quantity, setQuantity] = useState(3);
  const [price, setPrice] = useState(24.5);

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-8 px-4 py-8">
      <DigitRoll
        label="Quantity"
        max={99}
        min={0}
        onValueChange={setQuantity}
        stepper
        value={quantity}
      />
      <DigitRoll
        label="Price"
        max={500}
        min={0}
        onValueChange={setPrice}
        precision={2}
        prefix="$"
        step={0.5}
        value={price}
      />
      <DigitRoll
        defaultValue={68}
        label="Volume"
        max={100}
        min={0}
        suffix="%"
      />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <DigitRollDemo />
    </div>
  );
}
`;export{e as default};