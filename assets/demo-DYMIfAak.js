var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Envelope, EnvelopeAddress, EnvelopeFront, EnvelopeLetter, EnvelopeSender, EnvelopeTrigger } from "../ll-envelope/ll-envelope"

function Example() {
  return (
    <Envelope className="w-80">
      <EnvelopeFront>
        <EnvelopeSender>The Stationer</EnvelopeSender>
        <EnvelopeAddress><p>Ada Lovelace</p><p>Paris</p></EnvelopeAddress>
        <EnvelopeTrigger>Read the letter from The Stationer</EnvelopeTrigger>
      </EnvelopeFront>
      <EnvelopeLetter>
        <p className="font-script text-2xl">Dear Ada,</p>
        <p>the flap is up and the letter comes out.</p>
      </EnvelopeLetter>
    </Envelope>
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