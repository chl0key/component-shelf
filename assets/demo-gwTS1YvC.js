var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/swap-panel.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type {
  SwapQuote,
  SwapStatus,
  SwapToken,
} from "./smooth-swap-panel";
import SwapPanel from "./smooth-swap-panel";
import { useState } from "react";

const QUOTE_DELAY_MS = 900;
const QUOTE_VALIDITY_MS = 20_000;
const MOCK_RATE = 0.412;

const NEBU: SwapToken = {
  balance: 1280.5,
  name: "Nebula",
  symbol: "NEBU",
};

const LUMEN: SwapToken = {
  name: "Lumen",
  symbol: "LUMEN",
};

function SwapPanelDemo() {
  const [amount, setAmount] = useState("100");
  const [status, setStatus] = useState<SwapStatus>("ready");
  const [quote, setQuote] = useState<SwapQuote | undefined>({
    expiresAt: Date.now() + QUOTE_VALIDITY_MS,
    fee: 0.002,
    output: 100 * MOCK_RATE,
    priceImpact: 0.004,
    rate: MOCK_RATE,
  });
  const [error, setError] = useState<string | undefined>();
  const [tokens, setTokens] = useState({ from: NEBU, to: LUMEN });

  const requestQuote = (nextAmount: string) => {
    setStatus("quoting");
    setError(undefined);
    setTimeout(() => {
      const parsed = Number.parseFloat(nextAmount);
      if (Number.isNaN(parsed) || parsed <= 0) {
        setStatus("error");
        setError("Enter an amount greater than zero.");
        setQuote(undefined);
        return;
      }
      setQuote({
        expiresAt: Date.now() + QUOTE_VALIDITY_MS,
        fee: parsed * 0.0002,
        output: parsed * MOCK_RATE,
        priceImpact: 0.004,
        rate: MOCK_RATE,
      });
      setStatus("ready");
    }, QUOTE_DELAY_MS);
  };

  const handleAmountChange = (value: string) => {
    setAmount(value);
    requestQuote(value);
  };

  const handleFlip = () => {
    setTokens((prev) => ({ from: prev.to, to: prev.from }));
    requestQuote(amount);
  };

  const handleSubmit = () => {
    setStatus("submitting");
    setTimeout(() => setStatus("ready"), QUOTE_DELAY_MS);
  };

  return (
    <div className="flex w-full items-center justify-center py-8">
      <SwapPanel
        amount={amount}
        error={error}
        from={tokens.from}
        onAmountChange={handleAmountChange}
        onFlip={handleFlip}
        onSubmit={handleSubmit}
        quote={quote}
        slippage={0.005}
        status={status}
        to={tokens.to}
      />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <SwapPanelDemo />
    </div>
  );
}
`;export{e as default};