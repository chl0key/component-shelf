var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Polaroid, PolaroidCaption, PolaroidImage } from "../ll-polaroid/ll-polaroid"

function Example() {
  return (
    <div className="flex items-start gap-6">
      <Polaroid tape="top" className="w-44">
        <PolaroidImage scene="hills" date="'25 8 09" />
        <PolaroidCaption>august, finally</PolaroidCaption>
      </Polaroid>
      <Polaroid fastener="pin" className="w-44">
        <PolaroidImage scene="sea" />
        <PolaroidCaption>the ferry home</PolaroidCaption>
      </Polaroid>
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