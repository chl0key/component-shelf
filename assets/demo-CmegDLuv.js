var e=`"use client";
// From Spell UI (https://github.com/xxtomm/spell-ui/blob/main/docs/exploding-input/demo.tsx), MIT. Copyright (c) 2025 Spell UI.
// Adapted for Chloe's component shelf: upstream demo, default-exported, import points at this folder.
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

import { ExplodingInput } from "./spell-exploding-input";

export default function Demo() {
  return (
    <label className="block">
      <input
        type="text"
        placeholder="try@spell.here"
        className="w-72 p-0 h-10 text-base border-b bg-background font-medium placeholder:font-medium outline-none"
      />
      <ExplodingInput
        className="z-50"
        content={[
          <span key="1" className="text-4xl">🤩</span>,
          <span key="2" className="text-4xl">👾</span>,
          <span key="3" className="text-4xl">😺</span>,
          <span key="4" className="text-4xl">👻</span>,
          <span key="5" className="text-4xl">🎃</span>,
          <span key="6" className="text-4xl">🖤</span>,
          <span key="7" className="text-4xl">🗯️</span>,
        ]}
        direction={{ horizontal: "left", vertical: "top" }}
        gravity={0.5}
        duration={3}
        count={3}
      />
    </label>
  );
}
`;export{e as default};