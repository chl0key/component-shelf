var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Receipt, ReceiptBarcode, ReceiptFooter, ReceiptHeader, ReceiptLine, ReceiptLines, ReceiptTotal } from "../ll-receipt/ll-receipt"

function Example() {
  return (
    <Receipt aria-label="Receipt from Looseleaf Cafe" className="w-64">
      <ReceiptHeader><span>Looseleaf Cafe</span><span>25 sep 2026</span></ReceiptHeader>
      <ReceiptLines>
        <ReceiptLine qty={1} price="4.50">oat latte</ReceiptLine>
        <ReceiptLine qty={3} price="9.00">washi tape</ReceiptLine>
      </ReceiptLines>
      <ReceiptTotal circled>13.50</ReceiptTotal>
      <ReceiptBarcode value="0042 1187" />
      <ReceiptFooter>thank you - come again</ReceiptFooter>
    </Receipt>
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