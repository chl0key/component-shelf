var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Quote, QuoteAttribution, QuoteText } from "../ll-quote/ll-quote"

function Example() {
  return (
    <Quote>
      <QuoteText>The best time to write it down was when it happened.</QuoteText>
      <QuoteAttribution>Ada, in the margin of a book</QuoteAttribution>
    </Quote>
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