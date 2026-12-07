var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Icon } from "../ll-icon/ll-icon"
import { Marker, MarkerContent, MarkerIcon } from "../ll-marker/ll-marker"

function Example() {
  return (
    <>
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Marker variant="separator" tone="new">
        <MarkerIcon><Icon name="asterisk" /></MarkerIcon>
        <MarkerContent>New messages</MarkerContent>
      </Marker>
    </>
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