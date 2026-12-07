var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/feedback.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies.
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

import { useState } from "react";
import { SuccessCheck, useShake } from "../diorama-feedback/diorama-feedback";
import { Button } from "../diorama-button/diorama-button";
import { Input } from "../diorama-input/diorama-input";

export default function Demo() {
  const { ref, shake } = useShake<HTMLInputElement>();
  const [code, setCode] = useState("");
  const [state, setState] = useState<"idle" | "wrong" | "right">("idle");
  return (
    <div className="diorama-scope">
      <form
        className="flex w-72 flex-col items-start gap-sm"
        onSubmit={(event) => {
          event.preventDefault();
          if (code === "1234") setState("right");
          else {
            setState("wrong");
            shake();
          }
        }}
      >
        <Input
          ref={ref}
          label="Verification code (try 1234)"
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            setState("idle");
          }}
          {...(state === "wrong" ? { errorText: "That code is not right." } : {})}
        />
        <div className="flex items-center gap-md">
          <Button type="submit">Verify</Button>
          {state === "right" && (
            <span className="flex items-center gap-xs text-label-md text-ink-primary">
              <SuccessCheck /> Verified
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
`;export{e as default};