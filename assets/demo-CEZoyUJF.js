var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { DirectionProvider, useDirection } from "../ll-direction/ll-direction"
import { Button } from "../ll-button/ll-button"

function ReadingWay() {
  const dir = useDirection()
  return <p className="text-sm">This page reads {dir === "rtl" ? "right to left" : "left to right"}.</p>
}

function Example() {
  return (
    <div className="flex flex-col gap-4">
      <DirectionProvider direction="ltr">
        <div dir="ltr" className="flex items-center gap-3"><Button>Next</Button><ReadingWay /></div>
      </DirectionProvider>
      <DirectionProvider direction="rtl">
        <div dir="rtl" className="flex items-center gap-3"><Button>Next</Button><ReadingWay /></div>
      </DirectionProvider>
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