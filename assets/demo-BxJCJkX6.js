var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { AspectRatio } from "../ll-aspect-ratio/ll-aspect-ratio"

const PHOTO = \`data:image/svg+xml;utf8,\${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#bcd8f0"/><path d="M0 70 Q40 50 80 66 T160 60 V90 H0Z" fill="#7fa37c"/><circle cx="124" cy="24" r="11" fill="#f7e38a"/></svg>')}\`

function Example() {
  return (
    <div className="w-72">
      <AspectRatio ratio={16 / 9}>
        <img src={PHOTO} alt="Hills under a pale sun" className="h-full w-full object-cover" />
      </AspectRatio>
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