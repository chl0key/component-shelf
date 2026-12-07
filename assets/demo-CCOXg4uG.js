var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Napkin, NapkinContent, NapkinFooter, NapkinTitle } from "../ll-napkin/ll-napkin"

function Example() {
  return (
    <Napkin fold="quarter" stain tape="top" className="w-72">
      <NapkinTitle>Specials</NapkinTitle>
      <NapkinContent>soup of the day, a very small pie</NapkinContent>
      <NapkinFooter>until six</NapkinFooter>
    </Napkin>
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