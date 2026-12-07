var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { LabelTag, LabelTagDescription, LabelTagPrice, LabelTagTitle } from "../ll-label-tag/ll-label-tag"

function Example() {
  return (
    <div className="flex items-start gap-8">
      <LabelTag twine="tomato">
        <LabelTagTitle>Sale</LabelTagTitle>
        <LabelTagDescription>while stocks last</LabelTagDescription>
        <LabelTagPrice>12.00</LabelTagPrice>
      </LabelTag>
      <LabelTag shape="round">
        <LabelTagTitle>New</LabelTagTitle>
      </LabelTag>
    </div>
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